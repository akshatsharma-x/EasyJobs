/**
 * In-memory columnar facet index — computes all 11 disjunctive facets (and the total) in one pass over
 * dictionary-encoded typed arrays (~ms for 100k jobs), instead of ~8 aggregate statements per search.
 *
 * Same semantics as the SQL facets (FILTERS / facetSql), which remain the fallback and the reference
 * implementation (tests assert identical results). Text matching still happens in Postgres (GIN); the
 * matched id set is passed in.
 *
 * Freshness: a full snapshot of open jobs is rebuilt every `rebuildMs`; changes made through this process
 * (or announced by other instances) are applied immediately through an overlay.
 */
import { sql } from "drizzle-orm";
import { POSTED_WITHIN_MS, type FacetBucket, type Facets, type SearchQuery, type SortBy } from "@easyjobs/contract";
import type { Executor } from "../client";
import { getListItems } from "../queries";
import { textArray } from "../sql-util";
import { FACET_DEFS, relevanceScore, textCondition, toBuckets, type TextMatch } from "./engine";
import { FILTERS, type FacetKey, type MatchableJob } from "./filters";

type ScalarKey = "type" | "level" | "mode" | "category" | "company";
type ArrayKey = "location" | "country" | "state" | "ctype" | "skills" | "batch" | "source" | "tag";
const SCALARS: readonly ScalarKey[] = ["type", "level", "mode", "category", "company"];
const ARRAYS: readonly ArrayKey[] = ["location", "country", "state", "ctype", "skills", "batch", "source", "tag"];

class Dict {
  readonly values: string[] = [];
  private readonly map = new Map<string, number>();
  code(v: string): number {
    let c = this.map.get(v);
    if (c === undefined) {
      c = this.values.length;
      this.values.push(v);
      this.map.set(v, c);
    }
    return c;
  }
  get(v: string): number | undefined {
    return this.map.get(v);
  }
  get size(): number {
    return this.values.length;
  }
}

/**
 * Open-addressing id → slot lookup for the hot text-score conversion (62k hits per query on broad
 * searches). ~2× faster than Map.get with the same key: FNV-1a over char codes, linear probing, and the
 * ids array itself for equality checks. Built once per snapshot; ids are unique (primary key).
 */
class IdIndex {
  private readonly table: Int32Array;
  private readonly mask: number;
  constructor(
    private readonly ids: readonly string[],
    n: number,
  ) {
    let size = 1;
    while (size < n * 2) size <<= 1;
    this.mask = size - 1;
    this.table = new Int32Array(size);
    for (let i = 0; i < n; i++) {
      let p = this.hash(ids[i]!);
      while (this.table[p] !== 0) p = (p + 1) & this.mask;
      this.table[p] = i + 1; // 0 = empty, stored as slot + 1
    }
  }
  private hash(s: string): number {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
    return h & this.mask;
  }
  /** Slot of `id`, or -1 when it is not part of the snapshot. */
  get(id: string): number {
    const ids = this.ids;
    const table = this.table;
    const mask = this.mask;
    let p = this.hash(id);
    for (;;) {
      const v = table[p]!;
      if (v === 0) return -1;
      if (ids[v - 1] === id) return v - 1;
      p = (p + 1) & mask;
    }
  }
}

interface Snapshot {
  n: number;
  ids: string[];
  slotOf: Map<string, number>;
  /** Fast id → slot lookup used by text-score conversion (see IdIndex). */
  byId: IdIndex;
  dicts: Record<ScalarKey | ArrayKey, Dict>;
  scalar: Record<ScalarKey, Uint32Array>;
  arr: Record<ArrayKey, { off: Uint32Array; codes: Uint32Array }>;
  official: Uint8Array;
  postedMs: Float64Array;
  salary: Float64Array;
  expMin: Float64Array;
  expMax: Float64Array;
  rankBase: Float64Array;
  /** 0 when the slot was superseded by the overlay (changed or closed since the snapshot). */
  alive: Uint8Array;
  /** Facet counts over every open job in the snapshot (queries with no active filter reuse them as-is). */
  baseCounts: Int32Array[];
  labels: { company: Map<string, string>; source: Map<string, string> };
  builtAt: number;
}

/** FACET_DEFS position of each facet (the index into counts[x] / extra[x]). */
const FACET_X = Object.fromEntries(FACET_DEFS.map((f, x) => [f.key, x])) as Record<FacetKey, number>;

interface OverlayJob {
  id: string;
  match: MatchableJob;
  values: Record<FacetKey, string[]>;
  rankBase: number;
  postedMs: number;
  /** coalesce(max, min) or NaN */
  salary: number;
}

interface Row {
  id: string;
  posted: number;
  off: boolean;
  type: string;
  level: string;
  mode: string | null;
  category: string;
  company: string;
  location: string[];
  ctype: string[];
  skills: string[];
  batch: string[];
  source: string[];
  tag: string[];
  country: string[];
  state: string[];
  salary: number | null;
  emin: number | null;
  emax: number | null;
  rank: number;
}

const NULL_CODE = 0; // code 0 of every scalar dict is reserved for SQL NULL (only `mode` can be null)

function valuesOf(m: MatchableJob): Record<FacetKey, string[]> {
  return {
    type: [m.jobType],
    level: [m.experienceLevel],
    mode: m.workMode ? [m.workMode] : [],
    category: [m.category],
    company: [m.companySlug],
    location: [...m.cities, ...(m.isRemote ? ["Remote"] : [])],
    country: [...m.countries],
    state: [...m.states],
    ctype: [...m.companyTags],
    skills: [...m.skills],
    batch: m.batches.map(String),
    source: [...m.sourceIds],
    tag: [...m.tags],
  };
}

/**
 * Per-filter evaluators on the snapshot; must cover FILTERS exactly (checked at construction).
 * Flat data descriptors (no per-request closures): the hot loops below stay monomorphic, which is
 * ~3× faster than calling freshly-created closures once per job per filter (see applyFilter).
 */
type Compiled =
  | { facet: FacetKey | null; kind: 0; col: Uint32Array; mask: Uint8Array }
  | { facet: FacetKey | null; kind: 1; off: Uint32Array; codes: Uint32Array; mask: Uint8Array }
  | { facet: FacetKey | null; kind: 2; official: Uint8Array }
  | { facet: FacetKey | null; kind: 3; postedMs: Float64Array; cutoff: number }
  | { facet: FacetKey | null; kind: 4; salary: Float64Array; min: number }
  | { facet: FacetKey | null; kind: 5; expMin: Float64Array; expMax: Float64Array; e: number };

/**
 * Apply one filter to the per-slot state array (0 = excluded, 1 = passes everything so far, 2 + f =
 * fails only facet f's own filter). `own` = 2 + facet index for facet filters, 0 for global filters:
 * a global failure excludes the slot, a facet failure records the facet (or excludes on a second one).
 */
function applyFilter(c: Compiled, st: Uint8Array, n: number, own: number): void {
  switch (c.kind) {
    case 0: {
      const { col, mask } = c;
      for (let i = 0; i < n; i++) {
        const v = st[i]!;
        if (v === 0 || v === own) continue;
        if (mask[col[i]!] !== 1) st[i] = v === 1 ? own : 0;
      }
      return;
    }
    case 1: {
      const { off, codes, mask } = c;
      for (let i = 0; i < n; i++) {
        const v = st[i]!;
        if (v === 0 || v === own) continue;
        const end = off[i + 1]!;
        let ok = 0;
        for (let y = off[i]!; y < end; y++) {
          if (mask[codes[y]!] === 1) {
            ok = 1;
            break;
          }
        }
        if (ok === 0) st[i] = v === 1 ? own : 0;
      }
      return;
    }
    case 2: {
      const { official } = c;
      for (let i = 0; i < n; i++) {
        const v = st[i]!;
        if (v === 0 || v === own) continue;
        if (official[i] !== 1) st[i] = v === 1 ? own : 0;
      }
      return;
    }
    case 3: {
      const { postedMs, cutoff } = c;
      for (let i = 0; i < n; i++) {
        const v = st[i]!;
        if (v === 0 || v === own) continue;
        if (!(postedMs[i]! >= cutoff)) st[i] = v === 1 ? own : 0;
      }
      return;
    }
    case 4: {
      const { salary, min } = c;
      for (let i = 0; i < n; i++) {
        const v = st[i]!;
        if (v === 0 || v === own) continue;
        if (!(salary[i]! >= min)) st[i] = v === 1 ? own : 0; // NaN (no salary) fails, like SQL NULL
      }
      return;
    }
    case 5: {
      const { expMin, expMax, e } = c;
      for (let i = 0; i < n; i++) {
        const v = st[i]!;
        if (v === 0 || v === own) continue;
        if (expMin[i]! > e || expMax[i]! < e) st[i] = v === 1 ? own : 0; // NaN bounds are open
      }
      return;
    }
  }
}

function mask(dict: Dict, values: readonly string[]): Uint8Array {
  const m = new Uint8Array(dict.size + 1);
  for (const v of values) {
    const c = dict.get(v);
    if (c !== undefined) m[c] = 1;
  }
  return m;
}

const SCALAR_FILTER: Partial<Record<keyof SearchQuery, ScalarKey>> = { type: "type", level: "level", mode: "mode", category: "category", company: "company" };
const ARRAY_FILTER: Partial<Record<keyof SearchQuery, ArrayKey>> = {
  location: "location",
  country: "country",
  state: "state",
  ctype: "ctype",
  skills: "skills",
  batch: "batch",
  source: "source",
  tag: "tag",
};
const OTHER_FILTERS = new Set<keyof SearchQuery>(["official", "posted", "salaryMin", "exp"]);

function compile(q: SearchQuery, s: Snapshot, now: Date): Compiled[] {
  const out: Compiled[] = [];
  for (const f of FILTERS) {
    if (!f.active(q)) continue;
    const scalar = SCALAR_FILTER[f.key];
    const array = ARRAY_FILTER[f.key];
    if (scalar) {
      const m = mask(s.dicts[scalar], (q[f.key] as unknown[]).map(String));
      if (scalar === "mode") m[NULL_CODE] = 0;
      out.push({ facet: f.facet, kind: 0, col: s.scalar[scalar], mask: m });
    } else if (array) {
      const vals = (q[f.key] as unknown[]).map(String).map((v) => (f.key === "location" && v.toLowerCase() === "remote" ? "Remote" : v));
      const col = s.arr[array];
      out.push({ facet: f.facet, kind: 1, off: col.off, codes: col.codes, mask: mask(s.dicts[array], vals) });
    } else if (f.key === "official") {
      out.push({ facet: null, kind: 2, official: s.official });
    } else if (f.key === "posted") {
      out.push({ facet: null, kind: 3, postedMs: s.postedMs, cutoff: now.getTime() - (POSTED_WITHIN_MS[q.posted] ?? 0) });
    } else if (f.key === "salaryMin") {
      out.push({ facet: null, kind: 4, salary: s.salary, min: q.salaryMin! });
    } else if (f.key === "exp") {
      out.push({ facet: null, kind: 5, expMin: s.expMin, expMax: s.expMax, e: q.exp! });
    } else {
      throw new Error(`facet index has no evaluator for filter "${String(f.key)}"`);
    }
  }
  return out;
}

/** Relevance scores of the open jobs matching a text query (parallel arrays: cheap to build and to convert). */
export interface TextScores {
  readonly ids: readonly string[];
  readonly scores: Float64Array;
  readonly size: number;
}

export interface FacetIndexOptions {
  /** Full rebuild interval (default 120 s). */
  rebuildMs?: number;
  /** Rebuild early once this many jobs sit in the overlay (default 5000). */
  maxOverlay?: number;
}

export class FacetIndex {
  private snap: Snapshot | null = null;
  private overlay = new Map<string, OverlayJob | null>();
  private building: Promise<void> | null = null;
  private pendingChanges: Promise<void> = Promise.resolve();
  private readonly rebuildMs: number;
  private readonly maxOverlay: number;
  /** Slot-aligned scores per (memoised) TextScores object, valid for one snapshot. */
  private readonly converted = new WeakMap<TextScores, { snap: Snapshot; bySlot: Float64Array; byId: Map<string, number> }>();
  /** Reusable per-slot filter state for search() (see the comment there). */
  private scratch = new Uint8Array(0);
  builds = 0;

  constructor(
    private readonly db: Executor,
    opts: FacetIndexOptions = {},
  ) {
    this.rebuildMs = opts.rebuildMs ?? 120_000;
    this.maxOverlay = opts.maxOverlay ?? 5000;
    for (const f of FILTERS) {
      if (!SCALAR_FILTER[f.key] && !ARRAY_FILTER[f.key] && !OTHER_FILTERS.has(f.key)) throw new Error(`facet index: unsupported filter ${String(f.key)}`);
    }
  }

  get ready(): boolean {
    return this.snap !== null;
  }

  get stats(): { jobs: number; overlay: number; ageMs: number; builds: number } {
    return { jobs: this.snap?.n ?? 0, overlay: this.overlay.size, ageMs: this.snap ? Date.now() - this.snap.builtAt : -1, builds: this.builds };
  }

  /** Build now (coalesced). */
  rebuild(): Promise<void> {
    if (!this.building) {
      this.building = this.build().finally(() => {
        this.building = null;
      });
    }
    return this.building;
  }

  /** Build on first use; afterwards rebuild in the background when old or the overlay is large. */
  async ensure(): Promise<void> {
    if (!this.snap) return this.rebuild();
    if (Date.now() - this.snap.builtAt > this.rebuildMs || this.overlay.size > this.maxOverlay) void this.rebuild().catch(() => {});
  }

  private async build(): Promise<void> {
    const startedAt = Date.now();
    // Changes that land while we read the snapshot must survive the swap: remember them and re-apply.
    const changedDuringBuild = new Set<string>();
    const unhook = this.trackChanges((ids) => ids.forEach((id) => changedDuringBuild.add(id)));
    try {
      const [rows, companies, sources] = await Promise.all([
        this.db.query<Row>(sql`
          SELECT j.id, (extract(epoch FROM j.posted_at) * 1000)::float8 AS posted, j.is_official AS off,
                 j.job_type AS type, j.experience_level AS level, j.work_mode AS mode, j.category, j.company_slug AS company,
                 (j.cities || CASE WHEN j.is_remote THEN ARRAY['Remote']::text[] ELSE ARRAY[]::text[] END) AS location,
                 j.company_tags AS ctype, j.skills, j.batches::text[] AS batch, j.source_ids AS source, j.tags AS tag, j.countries AS country, j.states AS state,
                 coalesce(j.salary_inr_yearly_max, j.salary_inr_yearly_min) AS salary, j.experience_min AS emin, j.experience_max AS emax,
                 j.rank_base AS rank
          FROM jobs j WHERE j.status = 'open'`),
        this.db.query<{ slug: string; name: string }>(sql`SELECT slug, name FROM companies`),
        this.db.query<{ id: string; name: string }>(sql`SELECT id, name FROM sources`),
      ]);
      const n = rows.length;
      const dicts = Object.fromEntries([...SCALARS, ...ARRAYS].map((k) => [k, new Dict()])) as Record<ScalarKey | ArrayKey, Dict>;
      for (const k of SCALARS) dicts[k].code("\u0000null");
      const scalar = Object.fromEntries(SCALARS.map((k) => [k, new Uint32Array(n)])) as Record<ScalarKey, Uint32Array>;
      const offs = Object.fromEntries(ARRAYS.map((k) => [k, new Uint32Array(n + 1)])) as Record<ArrayKey, Uint32Array>;
      const codeLists = Object.fromEntries(ARRAYS.map((k) => [k, [] as number[]])) as Record<ArrayKey, number[]>;
      const official = new Uint8Array(n);
      const postedMs = new Float64Array(n);
      const salary = new Float64Array(n);
      const expMin = new Float64Array(n);
      const expMax = new Float64Array(n);
      const rankBase = new Float64Array(n);
      const ids = new Array<string>(n);
      const slotOf = new Map<string, number>();
      for (let i = 0; i < n; i++) {
        const r = rows[i]!;
        ids[i] = r.id;
        slotOf.set(r.id, i);
        for (const k of SCALARS) {
          const v = r[k];
          scalar[k][i] = v === null ? NULL_CODE : dicts[k].code(v);
        }
        for (const k of ARRAYS) {
          offs[k][i] = codeLists[k].length;
          for (const v of r[k] ?? []) codeLists[k].push(dicts[k].code(v));
        }
        official[i] = r.off ? 1 : 0;
        postedMs[i] = r.posted;
        salary[i] = r.salary ?? NaN;
        expMin[i] = r.emin ?? NaN;
        expMax[i] = r.emax ?? NaN;
        rankBase[i] = r.rank;
      }
      const arr = {} as Snapshot["arr"];
      for (const k of ARRAYS) {
        offs[k][n] = codeLists[k].length;
        arr[k] = { off: offs[k], codes: Uint32Array.from(codeLists[k]) };
      }
      const baseCounts: Int32Array[] = FACET_DEFS.map((f) => new Int32Array(dicts[f.key as ScalarKey | ArrayKey].size + 1));
      for (let x = 0; x < FACET_DEFS.length; x++) {
        const key = FACET_DEFS[x]!.key;
        const c = baseCounts[x]!;
        if ((SCALARS as readonly string[]).includes(key)) {
          const col = scalar[key as ScalarKey];
          for (let i = 0; i < n; i++) c[col[i]!]!++;
          c[NULL_CODE] = 0;
        } else {
          const { off, codes } = arr[key as ArrayKey];
          for (let i = 0; i < n; i++) {
            for (let y = off[i]!, end = off[i + 1]!; y < end; y++) c[codes[y]!]!++;
          }
        }
      }
      const snap: Snapshot = {
        n,
        ids,
        slotOf,
        byId: new IdIndex(ids, n),
        dicts,
        scalar,
        arr,
        official,
        postedMs,
        salary,
        expMin,
        expMax,
        rankBase,
        alive: new Uint8Array(n).fill(1),
        baseCounts,
        labels: { company: new Map(companies.map((c) => [c.slug, c.name])), source: new Map(sources.map((s) => [s.id, s.name])) },
        builtAt: startedAt,
      };
      this.snap = snap;
      this.overlay = new Map();
      this.builds++;
    } finally {
      unhook();
    }
    if (changedDuringBuild.size > 0) await this.applyChanges([...changedDuringBuild]);
  }

  private listeners = new Set<(ids: readonly string[]) => void>();
  private trackChanges(fn: (ids: readonly string[]) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  /** Jobs changed (created, updated, closed): refetch them into the overlay. Serialised. */
  applyChanges(ids: readonly string[]): Promise<void> {
    if (ids.length === 0) return this.pendingChanges;
    for (const l of this.listeners) l(ids);
    this.pendingChanges = this.pendingChanges
      .catch(() => undefined)
      .then(async () => {
        if (!this.snap) return;
        const unique = [...new Set(ids)];
        const [items, ranks] = await Promise.all([
          getListItems(this.db, unique),
          this.db.query<{ id: string; rank: number }>(sql`SELECT id, rank_base AS rank FROM jobs WHERE id = ANY(${textArray(unique)})`),
        ]);
        const fresh = new Map(items.map((e) => [e.item.id, e.match]));
        const rankOf = new Map(ranks.map((r) => [r.id, r.rank]));
        const snap = this.snap;
        for (const id of unique) {
          const slot = snap.slotOf.get(id);
          if (slot !== undefined) snap.alive[slot] = 0;
          const m = fresh.get(id);
          this.overlay.set(
            id,
            m && m.status === "open"
              ? { id, match: m, values: valuesOf(m), rankBase: rankOf.get(id) ?? 0, postedMs: Date.parse(m.postedAt), salary: m.salaryInrYearlyMax ?? m.salaryInrYearlyMin ?? NaN }
              : null,
          );
        }
        // labels for new companies / sources
        const newCompanies = unique.map((id) => fresh.get(id)?.companySlug).filter((s): s is string => !!s && !snap.labels.company.has(s));
        if (newCompanies.length > 0) {
          for (const c of await this.db.query<{ slug: string; name: string }>(sql`SELECT slug, name FROM companies WHERE slug = ANY(${textArray(newCompanies)})`)) {
            snap.labels.company.set(c.slug, c.name);
          }
        }
      });
    return this.pendingChanges;
  }

  /**
   * One pass: disjunctive facets, total and the requested page (ids, in the same order as the SQL ORDER BY).
   * `scores` = relevance score of every open job matching the free text (null without text).
   * Returns null when the index is not built yet (callers fall back to SQL).
   */
  async search(
    q: SearchQuery,
    scores: TextScores | null,
    now: Date,
    page: { offset: number; limit: number },
  ): Promise<{ facets: Facets; total: number; pageIds: string[] } | null> {
    await this.pendingChanges.catch(() => undefined);
    const s = this.snap;
    if (!s) return null;
    const compiled = compile(q, s, now);
    const facetIdx = new Map<FacetKey, number>(FACET_DEFS.map((f, k) => [f.key, k]));
    // No active filter, no free-text match and an up-to-date snapshot: every facet just counts all open
    // jobs, so reuse the counts precomputed at build time instead of re-tallying ~100k slots for nothing.
    const preCounted = compiled.length === 0 && !scores && this.overlay.size === 0;
    const counts: Int32Array[] = preCounted ? s.baseCounts : FACET_DEFS.map((f) => new Int32Array(s.dicts[f.key as ScalarKey | ArrayKey].size + 1));
    let textScore: Float64Array | null = null;
    let scoreById: Map<string, number> | null = null;
    if (scores) {
      let conv = this.converted.get(scores);
      if (!conv || conv.snap !== s) {
        const bySlot = new Float64Array(s.n).fill(NaN);
        const byId = new Map<string, number>(); // only ids outside the snapshot (new since the last rebuild)
        const lookup = s.byId;
        const hitIds = scores.ids;
        const hitScores = scores.scores;
        const size = scores.size;
        for (let x = 0; x < size; x++) {
          const id = hitIds[x]!;
          const slot = lookup.get(id);
          if (slot >= 0) bySlot[slot] = hitScores[x]!;
          else byId.set(id, hitScores[x]!);
        }
        conv = { snap: s, bySlot, byId };
        this.converted.set(scores, conv);
      }
      textScore = conv.bySlot;
      scoreById = conv.byId;
    }
    const overlayScore = (id: string): number | undefined => {
      if (!scores) return undefined;
      const hit = scoreById!.get(id);
      if (hit !== undefined) return hit;
      const slot = s.slotOf.get(id); // changed job that is also in the snapshot
      return slot !== undefined && !Number.isNaN(textScore![slot]!) ? textScore![slot]! : undefined;
    };
    // page candidates: sort keys exactly like orderBy() in engine.ts, held in flat per-slot arrays so the
    // heap compares plain numbers (no per-candidate closures).
    const sort: SortBy = q.sort;
    const k = page.offset + page.limit;
    const top = new TopK(k);
    let k1: Float64Array;
    let k2: Float64Array | null = null;
    if (sort === "newest") k1 = s.postedMs;
    else if (sort === "salary") {
      const sal = s.salary;
      const derived = new Float64Array(s.n);
      for (let i = 0; i < s.n; i++) derived[i] = Number.isNaN(sal[i]!) ? -Infinity : sal[i]!; // NULL salary sorts last
      k1 = derived;
      k2 = s.rankBase;
    } else k1 = textScore ?? s.rankBase;
    const keys: SortKeys = { k1, k2, ids: s.ids, ov1: [], ov2: [], ovIds: [] };

    // Pass 1 — per slot: 0 = excluded, 1 = passes every filter, 2 + f = fails only facet f's own filter.
    // Reuses a scratch buffer: from here to the return everything is synchronous (no awaits), so concurrent
    // searches cannot observe each other's state.
    const n = s.n;
    let state = this.scratch;
    if (state.length < n) state = this.scratch = new Uint8Array(n);
    if (textScore) {
      const alive = s.alive;
      const ts = textScore;
      for (let i = 0; i < n; i++) state[i] = alive[i] === 1 && !Number.isNaN(ts[i]!) ? 1 : 0;
    } else {
      state.set(s.alive.subarray(0, n), 0);
    }
    for (const c of compiled) applyFilter(c, state, n, c.facet === null ? 0 : 2 + facetIdx.get(c.facet)!);
    let total = 0;
    if (k > 0) {
      for (let i = 0; i < n; i++) {
        if (state[i] === 1) {
          total++;
          top.offer(i, keys);
        }
      }
    } else {
      for (let i = 0; i < n; i++) if (state[i] === 1) total++;
    }
    // Pass 2 — tally all facets in one pass over the state array (skipped when preCounted):
    // a slot passing every filter counts for every facet; a slot failing only facet x counts for x alone.
    if (!preCounted) {
      const st = state;
      const sc = s.scalar;
      const ar = s.arr;
      const cT = counts[FACET_X.type]!,
        cL = counts[FACET_X.level]!,
        cM = counts[FACET_X.mode]!,
        cC = counts[FACET_X.category]!,
        cCo = counts[FACET_X.company]!;
      const cLoc = counts[FACET_X.location]!,
        cCountry = counts[FACET_X.country]!,
        cState = counts[FACET_X.state]!,
        cCt = counts[FACET_X.ctype]!,
        cSk = counts[FACET_X.skills]!,
        cB = counts[FACET_X.batch]!,
        cSo = counts[FACET_X.source]!,
        cTg = counts[FACET_X.tag]!;
      const colT = sc.type,
        colL = sc.level,
        colM = sc.mode,
        colC = sc.category,
        colCo = sc.company;
      const aLoc = ar.location,
        aCountry = ar.country,
        aState = ar.state,
        aCt = ar.ctype,
        aSk = ar.skills,
        aB = ar.batch,
        aSo = ar.source,
        aTg = ar.tag;
      for (let i = 0; i < n; i++) {
        const v = st[i]!;
        if (v === 0) continue;
        if (v === 1) {
          cT[colT[i]!]!++;
          cL[colL[i]!]!++;
          cM[colM[i]!]!++;
          cC[colC[i]!]!++;
          cCo[colCo[i]!]!++;
          for (let y = aLoc.off[i]!, e = aLoc.off[i + 1]!; y < e; y++) cLoc[aLoc.codes[y]!]!++;
          for (let y = aCountry.off[i]!, e = aCountry.off[i + 1]!; y < e; y++) cCountry[aCountry.codes[y]!]!++;
          for (let y = aState.off[i]!, e = aState.off[i + 1]!; y < e; y++) cState[aState.codes[y]!]!++;
          for (let y = aCt.off[i]!, e = aCt.off[i + 1]!; y < e; y++) cCt[aCt.codes[y]!]!++;
          for (let y = aSk.off[i]!, e = aSk.off[i + 1]!; y < e; y++) cSk[aSk.codes[y]!]!++;
          for (let y = aB.off[i]!, e = aB.off[i + 1]!; y < e; y++) cB[aB.codes[y]!]!++;
          for (let y = aSo.off[i]!, e = aSo.off[i + 1]!; y < e; y++) cSo[aSo.codes[y]!]!++;
          for (let y = aTg.off[i]!, e = aTg.off[i + 1]!; y < e; y++) cTg[aTg.codes[y]!]!++;
          continue;
        }
        const x = v - 2;
        if (x === FACET_X.location) {
          for (let y = aLoc.off[i]!, e = aLoc.off[i + 1]!; y < e; y++) cLoc[aLoc.codes[y]!]!++;
        } else if (x === FACET_X.country) {
          for (let y = aCountry.off[i]!, e = aCountry.off[i + 1]!; y < e; y++) cCountry[aCountry.codes[y]!]!++;
        } else if (x === FACET_X.state) {
          for (let y = aState.off[i]!, e = aState.off[i + 1]!; y < e; y++) cState[aState.codes[y]!]!++;
        } else if (x === FACET_X.ctype) {
          for (let y = aCt.off[i]!, e = aCt.off[i + 1]!; y < e; y++) cCt[aCt.codes[y]!]!++;
        } else if (x === FACET_X.skills) {
          for (let y = aSk.off[i]!, e = aSk.off[i + 1]!; y < e; y++) cSk[aSk.codes[y]!]!++;
        } else if (x === FACET_X.batch) {
          for (let y = aB.off[i]!, e = aB.off[i + 1]!; y < e; y++) cB[aB.codes[y]!]!++;
        } else if (x === FACET_X.source) {
          for (let y = aSo.off[i]!, e = aSo.off[i + 1]!; y < e; y++) cSo[aSo.codes[y]!]!++;
        } else if (x === FACET_X.tag) {
          for (let y = aTg.off[i]!, e = aTg.off[i + 1]!; y < e; y++) cTg[aTg.codes[y]!]!++;
        } else if (x === FACET_X.type) cT[colT[i]!]!++;
        else if (x === FACET_X.level) cL[colL[i]!]!++;
        else if (x === FACET_X.mode) cM[colM[i]!]!++;
        else if (x === FACET_X.category) cC[colC[i]!]!++;
        else cCo[colCo[i]!]!++;
      }
      cM[NULL_CODE] = 0;
    }

    // Overlay (changed since the snapshot): same logic with the JS predicates.
    const extra = FACET_DEFS.map(() => new Map<string, number>());
    const activeFacetFilters = FILTERS.filter((f) => f.active(q) && f.facet !== null);
    const activeGlobal = FILTERS.filter((f) => f.active(q) && f.facet === null);
    for (const [id, job] of this.overlay) {
      if (!job) continue;
      if (scores && overlayScore(id) === undefined) continue;
      if (!activeGlobal.every((f) => f.test(job.match, q, now))) continue;
      const failing = activeFacetFilters.filter((f) => !f.test(job.match, q, now));
      if (failing.length > 1) continue;
      const targets = failing.length === 0 ? FACET_DEFS.map((_, x) => x) : [facetIdx.get(failing[0]!.facet!)!];
      if (failing.length === 0) {
        total++;
        keys.ovIds.push(job.id);
        keys.ov1.push(
          sort === "newest" ? job.postedMs : sort === "salary" ? (Number.isNaN(job.salary) ? -Infinity : job.salary) : scores ? overlayScore(id)! : job.rankBase,
        );
        if (sort === "salary") keys.ov2.push(job.rankBase);
        if (k > 0) top.offer(-keys.ovIds.length, keys);
      }
      for (const x of targets) for (const v of job.values[FACET_DEFS[x]!.key]) extra[x]!.set(v, (extra[x]!.get(v) ?? 0) + 1);
    }

    const facets = {} as Record<FacetKey, FacetBucket[]>;
    for (let x = 0; x < FACET_DEFS.length; x++) {
      const f = FACET_DEFS[x]!;
      const dict = s.dicts[f.key as ScalarKey | ArrayKey];
      const merged = new Map<string, number>(extra[x]);
      const c = counts[x]!;
      for (let code = 0; code < dict.size; code++) {
        if (c[code]! > 0) merged.set(dict.values[code]!, (merged.get(dict.values[code]!) ?? 0) + c[code]!);
      }
      // same cut as SQL: ORDER BY count DESC, value COLLATE "C" (code-point order), top N + selected values
      const all = [...merged].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
      const selected = new Set(f.selected(q));
      const kept = f.top === null ? all : all.filter((e, idx) => idx < f.top! || selected.has(e[0]));
      const labels = f.labelJoin === "companies" ? s.labels.company : f.labelJoin === "sources" ? s.labels.source : null;
      facets[f.key] = toBuckets(f, kept.map(([value, count]) => ({ value, count, label: labels?.get(value) ?? null })), q);
    }
    const pageIds = top
      .sorted(keys)
      .slice(page.offset, page.offset + page.limit)
      .map((slot) => (slot < 0 ? keys.ovIds[-1 - slot]! : s.ids[slot]!));
    return { facets: facets as Facets, total, pageIds };
  }
}

/** Sort keys for page selection: snapshot slots index k1/k2/ids, overlay jobs (negative slots) index the ov* arrays. */
interface SortKeys {
  k1: Float64Array;
  /** Secondary key (rank_base for salary sort), or null. */
  k2: Float64Array | null;
  ids: string[];
  ov1: number[];
  ov2: number[];
  ovIds: string[];
}

/** True when candidate `a` ranks before `b` (primary key DESC, optional secondary DESC, id COLLATE "C" ASC). */
function slotBetter(a: number, b: number, keys: SortKeys): boolean {
  const a1 = a < 0 ? keys.ov1[-1 - a]! : keys.k1[a]!;
  const b1 = b < 0 ? keys.ov1[-1 - b]! : keys.k1[b]!;
  if (a1 !== b1) return a1 > b1;
  const k2 = keys.k2;
  if (k2 !== null) {
    const a2 = a < 0 ? keys.ov2[-1 - a]! : k2[a]!;
    const b2 = b < 0 ? keys.ov2[-1 - b]! : k2[b]!;
    if (a2 !== b2) return a2 > b2;
  }
  return (a < 0 ? keys.ovIds[-1 - a]! : keys.ids[a]!) < (b < 0 ? keys.ovIds[-1 - b]! : keys.ids[b]!);
}

/** Bounded selection of the k best candidates (binary heap with the worst on top). */
class TopK {
  private readonly heap: number[] = [];
  constructor(private readonly k: number) {}
  offer(x: number, keys: SortKeys): void {
    const h = this.heap;
    const k = this.k;
    if (h.length < k) {
      h.push(x);
      let i = h.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (!slotBetter(h[p]!, h[i]!, keys)) break; // parent must be worse than child
        const t = h[p]!;
        h[p] = h[i]!;
        h[i] = t;
        i = p;
      }
      return;
    }
    if (!slotBetter(x, h[0]!, keys)) return;
    h[0] = x;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1;
      const r = l + 1;
      let worst = i;
      if (l < h.length && slotBetter(h[worst]!, h[l]!, keys)) worst = l;
      if (r < h.length && slotBetter(h[worst]!, h[r]!, keys)) worst = r;
      if (worst === i) break;
      const t = h[worst]!;
      h[worst] = h[i]!;
      h[i] = t;
      i = worst;
    }
  }
  sorted(keys: SortKeys): number[] {
    return [...this.heap].sort((a, b) => (slotBetter(a, b, keys) ? -1 : slotBetter(b, a, keys) ? 1 : 0));
  }
}

/** Relevance score of every open job matching the free text (one GIN statement), for FacetIndex.search. */
export async function textScores(db: Executor, text: TextMatch): Promise<TextScores | null> {
  const cond = textCondition(text);
  if (!cond) return null;
  const [row] = await db.queryIndexed<{ s: string | null }>(sql`
    SELECT string_agg(j.id || ' ' || (${relevanceScore(text)})::text, ',') AS s FROM jobs j WHERE j.status = 'open' AND ${cond}`);
  const str = row?.s;
  if (!str) return { ids: [], scores: new Float64Array(0), size: 0 };
  // Format: "<id> <score>,<id> <score>,…". Scanned by index (split() + slice() would allocate two extra
  // strings per hit; broad searches return tens of thousands of hits).
  const len = str.length;
  const ids: string[] = [];
  const scoreList: number[] = [];
  let p = 0;
  while (p < len) {
    const sp = str.indexOf(" ", p);
    if (sp < 0) break;
    let e = sp + 1;
    while (e < len && str.charCodeAt(e) !== 44) e++; // ','
    ids.push(str.slice(p, sp));
    scoreList.push(+str.slice(sp + 1, e));
    p = e + 1;
  }
  return { ids, scores: Float64Array.from(scoreList), size: ids.length };
}
