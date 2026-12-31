"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { notify } from "@/lib/notify";
import { DEFAULT_SEARCH_QUERY } from "@easyjobs/contract";
import { SearchBox } from "@/components/jobs/search-box";
import { api } from "@/lib/api";
import { jobsHref } from "@/lib/presets";

interface SmartCompany {
  slug: string;
  name: string;
}

export function HeroSearch(): React.JSX.Element {
  const router = useRouter();
  const [what, setWhat] = useState("");
  const [where, setWhere] = useState("");
  // Company names for smart detection — fetched once the user starts typing, not on page load (plain fetch,
  // so the home route needs no query client).
  const companiesRef = useRef<Promise<SmartCompany[]> | null>(null);
  const companies = (): Promise<SmartCompany[]> =>
    (companiesRef.current ??= api
      .companies({ pageSize: 100 })
      .then((r) => r.data.map((c) => ({ slug: c.slug, name: c.name })))
      .catch(() => []));
  const engage = (v: string): void => {
    if (v) void companies();
  };

  const submit = async (whatText: string, whereText: string): Promise<void> => {
    // The smart-query parser is loaded on first submit (keeps it off the critical path).
    const [{ normalizeWhere, smartSubmit }, list] = await Promise.all([import("@/lib/smart-submit"), companies()]);
    const { next, tokens } = smartSubmit(DEFAULT_SEARCH_QUERY, whatText, whereText, list);
    router.push(jobsHref(next));
    if (tokens.length > 0) {
      const plain = { ...DEFAULT_SEARCH_QUERY, q: whatText.trim() || undefined, ...(normalizeWhere(whereText) ?? {}) };
      notify.message("Smart filters applied", {
        description: tokens.map((t) => t.label).join(" · "),
        action: { label: "Undo", onClick: () => router.replace(jobsHref(plain)) },
      });
    }
  };

  return (
    <SearchBox
      variant="hero"
      primary
      what={what}
      where={where}
      onWhatChange={(v) => {
        engage(v);
        setWhat(v);
      }}
      onWhereChange={(v) => {
        engage(v);
        setWhere(v);
      }}
      onSubmit={(w, l) => void submit(w, l)}
      onPickCompany={(c) => router.push(jobsHref({ company: [c.slug] }))}
      onPickSkill={(s) => router.push(jobsHref({ skills: [s] }))}
      onPickLocation={(l) => setWhere(l)}
      onPickCountry={(c) => setWhere(c.name)}
      onPickState={(s) => setWhere(s)}
    />
  );
}
