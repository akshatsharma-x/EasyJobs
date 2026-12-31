import { knownState, type SearchQuery } from "@easyjobs/contract";
import { applySmartPatch, canonicalCity, canonicalCountry, parseSmartQuery, type SmartCompany, type SmartToken } from "@/lib/smart-query";

const titleCase = (s: string): string => s.replace(/\b\p{L}/gu, (c) => c.toUpperCase());

export type PlaceFilters = Partial<Pick<SearchQuery, "location" | "country" | "state">>;

/**
 * "where" box → place filters. Country names/aliases ("India", "usa", "uk", "england") become the country filter;
 * cities ("bangalore" → "Bengaluru") become location; known states ("karnataka") become the state filter; remote
 * phrases become location "Remote". Returns null for an empty box; unknown text passes through as a location.
 */
export function normalizeWhere(where: string): PlaceFilters | null {
  const w = where.trim();
  if (!w) return null;
  if (/^(remote|wfh|work from home|anywhere)$/i.test(w)) return { location: ["Remote"] };
  const head = w.split(",")[0]?.trim() ?? w;
  const country = canonicalCountry(w) ?? canonicalCountry(head);
  if (country) return { country: [country] };
  const city = canonicalCity(w);
  if (city) return { location: [city] };
  const state = knownState(w) ?? knownState(head);
  if (state) return { state: [state] };
  return { location: [titleCase(w.toLowerCase())] };
}

export interface SmartSubmitResult {
  next: SearchQuery;
  tokens: SmartToken[];
}

/**
 * Turns free text into filters (smart search) and merges the "where" box.
 * - `where === null` leaves the place filters (location / country / state) untouched (the box was not edited).
 * - A non-null `where` is authoritative for the place: remote/city → location, country → country filter, state →
 *   state filter; an empty box falls back to city/state/country tokens found in `what` (so typed text still counts).
 */
export function smartSubmit(base: SearchQuery, what: string, where: string | null, companies: SmartCompany[]): SmartSubmitResult {
  const parsed = parseSmartQuery(what, companies);
  let next = applySmartPatch(base, parsed);
  if (where !== null) {
    const place = normalizeWhere(where);
    next = {
      ...next,
      location: place?.location ?? parsed.patch.location,
      country: place?.country ?? parsed.patch.country,
      state: place?.state ?? parsed.patch.state,
    };
  }
  return { next: { ...next, page: 1 }, tokens: parsed.tokens };
}
