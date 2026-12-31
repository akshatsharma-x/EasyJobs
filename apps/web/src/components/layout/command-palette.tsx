"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Command } from "cmdk";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Bookmark, Briefcase, Building2, Flag, Globe, GraduationCap, House, Info, Laptop, MapPin, Moon, Search, Sparkles, Sun, Zap } from "lucide-react";
import { DEFAULT_SEARCH_QUERY } from "@easyjobs/contract";
import { DataProviders } from "@/components/data-providers";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { CompanyLogo } from "@/components/company/company-logo";
import { api } from "@/lib/api";
import { suggestOptions } from "@/lib/query-keys";
import { useDebouncedValue } from "@/lib/hooks/use-debounced";
import { PALETTE_PRESETS, jobsHref } from "@/lib/presets";
import { smartSubmit } from "@/lib/smart-submit";
import { formatCount } from "@/lib/format";

const PAGES = [
  { href: "/", label: "Home", icon: House },
  { href: "/jobs", label: "All jobs", icon: Briefcase },
  { href: "/internships", label: "Internships", icon: GraduationCap },
  { href: "/freshers", label: "Fresher jobs", icon: Sparkles },
  { href: "/remote", label: "Remote jobs", icon: Globe },
  { href: "/companies", label: "Companies", icon: Building2 },
  { href: "/saved", label: "Saved jobs & tracker", icon: Bookmark },
  { href: "/about", label: "About & sources", icon: Info },
];

const THEMES = [
  { id: "light", label: "Light theme", icon: Sun },
  { id: "dark", label: "Dark theme", icon: Moon, testId: "palette-dark" },
  { id: "system", label: "Match system", icon: Laptop },
] as const;

const itemClass =
  "flex cursor-pointer select-none items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground outline-none data-[selected=true]:bg-muted [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground";
const groupClass =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-subtle-foreground";

/** Public entry: the palette runs React Query for suggestions, so the providers travel in this lazy chunk. */
export function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }): React.JSX.Element {
  return (
    <DataProviders>
      <CommandPaletteInner open={open} onOpenChange={onOpenChange} />
    </DataProviders>
  );
}

function CommandPaletteInner({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }): React.JSX.Element {
  const router = useRouter();
  const { setTheme } = useTheme();
  const [text, setText] = useState("");
  const trimmed = text.trim();
  const term = useDebouncedValue(trimmed, 120);
  const { data: suggest } = useQuery({ ...suggestOptions(term), enabled: open });
  const { data: top } = useQuery({
    queryKey: ["companies", "palette"],
    queryFn: ({ signal }) => api.companies({ pageSize: 8 }, { signal }),
    enabled: open,
    staleTime: 5 * 60_000,
  });
  // Suggestions are shown only once they belong to the exact text in the input (no debounce/placeholder leftovers).
  const fresh = term === trimmed ? suggest : undefined;

  const tokens = trimmed.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (s: string): boolean => tokens.every((t) => s.toLowerCase().includes(t));

  const close = (): void => {
    onOpenChange(false);
    setText("");
  };
  const go = (href: string): void => {
    close();
    router.push(href);
  };
  const searchFor = (value: string): void => {
    const known = [...(fresh?.companies ?? []), ...(top?.data ?? [])].map((c) => ({ slug: c.slug, name: c.name }));
    const { next } = smartSubmit(DEFAULT_SEARCH_QUERY, value, null, known);
    go(jobsHref(next));
  };

  const companies = trimmed ? (fresh?.companies ?? []) : (top?.data ?? []);
  const titles = trimmed ? (fresh?.titles ?? []).slice(0, 4) : [];
  const countries = trimmed ? (fresh?.countries ?? []).slice(0, 3) : [];
  // An exact country name/code ("india", "in") shows only that country — not lookalike states/cities (Indiana, Indianapolis).
  const needle = trimmed.toLowerCase();
  const countryExact = Boolean(countries.some((c) => c.name.toLowerCase() === needle || c.code.toLowerCase() === needle));
  const cities = trimmed && !countryExact ? (fresh?.locations ?? []).slice(0, 4) : [];
  const states =
    trimmed && !countryExact
      ? (fresh?.states ?? []).filter((s) => !cities.some((c) => c.toLowerCase() === s.name.toLowerCase())).slice(0, 2)
      : [];
  const skills = trimmed ? (fresh?.skills ?? []).slice(0, 3) : [];
  const presets = PALETTE_PRESETS.filter((p) => matches(`${p.label} ${p.hint}`));
  const pages = PAGES.filter((p) => matches(p.label));
  const themes = THEMES.filter((t) => tokens.length === 0 || matches(t.label));

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? onOpenChange(true) : close())}>
      <DialogContent
        hideClose
        className="top-[12vh] max-w-[620px] translate-y-0 overflow-hidden p-0 data-[state=open]:slide-in-from-top-2"
        data-testid="command-palette"
      >
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <DialogDescription className="sr-only">Search jobs and companies, jump to presets and pages, or change the theme.</DialogDescription>
        {/* Filtering is done here (tokens over static items, API suggestions for the rest) so every rendered row is
            selectable: Enter on the first row always searches exactly the typed text, never a stale preset. */}
        <Command shouldFilter={false} loop label="Command palette" className="flex max-h-[min(70vh,560px)] flex-col">
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search className="size-[18px] text-subtle-foreground" />
            <Command.Input
              value={text}
              onValueChange={setText}
              placeholder="Search jobs, companies, countries…"
              className="h-14 flex-1 bg-transparent text-[15px] outline-none placeholder:text-subtle-foreground"
            />
            <Kbd>Esc</Kbd>
          </div>
          <Command.List className="scroll-quiet flex-1 overflow-y-auto overscroll-contain p-2">
            {trimmed && (
              <Command.Group heading="Search" className={groupClass}>
                <Command.Item value={`search ${trimmed}`} onSelect={() => searchFor(trimmed)} className={itemClass}>
                  <Search />
                  <span className="min-w-0 flex-1 truncate">
                    Search jobs for <span className="font-medium">“{trimmed}”</span>
                  </span>
                  <ArrowRight />
                </Command.Item>
                {titles.map((t) => (
                  <Command.Item key={t} value={`title ${t}`} onSelect={() => searchFor(t)} className={itemClass}>
                    <Briefcase />
                    <span className="truncate">{t}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            {countries.length > 0 && (
              <Command.Group heading="Countries" className={groupClass}>
                {countries.map((c) => (
                  <Command.Item key={c.code} value={`country ${c.code}`} onSelect={() => go(jobsHref({ country: [c.code] }))} className={itemClass}>
                    <Flag />
                    <span className="flex-1 truncate">{c.name}</span>
                    <span className="font-mono text-xs text-subtle-foreground tabular">{formatCount(c.openJobs)} open</span>
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            {states.length > 0 && (
              <Command.Group heading="States" className={groupClass}>
                {states.map((s) => (
                  <Command.Item key={s.name} value={`state ${s.name}`} onSelect={() => go(jobsHref({ state: [s.name] }))} className={itemClass}>
                    <MapPin />
                    <span className="flex-1 truncate">{s.name}</span>
                    <span className="font-mono text-xs text-subtle-foreground tabular">{formatCount(s.openJobs)} open</span>
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            {cities.length > 0 && (
              <Command.Group heading="Cities" className={groupClass}>
                {cities.map((l) => (
                  <Command.Item key={l} value={`city ${l}`} onSelect={() => go(jobsHref({ location: [l] }))} className={itemClass}>
                    <MapPin />
                    <span className="flex-1 truncate">{l}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            {companies.length > 0 && (
              <Command.Group heading="Companies" className={groupClass}>
                {companies.slice(0, 6).map((c) => (
                  <Command.Item key={c.slug} value={`company ${c.slug}`} onSelect={() => go(`/companies/${c.slug}`)} className={itemClass}>
                    <CompanyLogo company={{ name: c.name, domain: (c as { domain?: string | null }).domain ?? null, logoUrl: c.logoUrl }} size={20} />
                    <span className="flex-1 truncate">{c.name}</span>
                    <span className="font-mono text-xs text-subtle-foreground tabular">{formatCount(c.openJobs)} open</span>
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            {skills.length > 0 && (
              <Command.Group heading="Skills" className={groupClass}>
                {skills.map((s) => (
                  <Command.Item key={s} value={`skill ${s}`} onSelect={() => go(jobsHref({ skills: [s] }))} className={itemClass}>
                    <Sparkles />
                    <span className="flex-1 truncate">{s}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            {presets.length > 0 && (
              <Command.Group heading="Presets" className={groupClass}>
                {presets.map((p) => (
                  <Command.Item key={p.label} value={`preset ${p.label}`} onSelect={() => go(jobsHref(p.query))} className={itemClass}>
                    <Zap />
                    <span className="flex-1">{p.label}</span>
                    <span className="text-xs text-subtle-foreground">{p.hint}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            {pages.length > 0 && (
              <Command.Group heading="Go to" className={groupClass}>
                {pages.map((p) => (
                  <Command.Item key={p.href} value={`go ${p.href}`} onSelect={() => go(p.href)} className={itemClass}>
                    <p.icon />
                    {p.label}
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            {themes.length > 0 && (
              <Command.Group heading="Theme" className={groupClass}>
                {themes.map((t) => (
                  <Command.Item
                    key={t.id}
                    value={`theme ${t.id}`}
                    onSelect={() => {
                      setTheme(t.id);
                      close();
                    }}
                    className={itemClass}
                    data-testid={"testId" in t ? t.testId : undefined}
                  >
                    <t.icon />
                    {t.label}
                  </Command.Item>
                ))}
              </Command.Group>
            )}
          </Command.List>
          <div className="flex items-center gap-4 border-t border-border bg-surface px-4 py-2.5 text-xs text-subtle-foreground">
            <span className="flex items-center gap-1.5">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd> navigate
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>↵</Kbd> select
            </span>
            <span className="ml-auto flex items-center gap-1.5">
              <Kbd>⌘K</Kbd> toggle
            </span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
