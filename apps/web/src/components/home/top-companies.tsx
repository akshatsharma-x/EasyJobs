import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CompanySummary } from "@easyjobs/contract";
import { CompanyLogo } from "@/components/company/company-logo";
import { formatCount } from "@/lib/format";
import { companyTagLabel } from "@/lib/labels";

export function TopCompanies({ companies }: { companies: CompanySummary[] }): React.JSX.Element {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" data-testid="top-companies">
      {companies.map((c, i) => (
        <li key={c.slug} className="reveal reveal-stagger h-full" style={{ "--i": i } as CSSProperties}>
          <Link
            href={`/companies/${c.slug}`}
            prefetch={false}
            className="group relative flex h-full items-center gap-3 overflow-hidden rounded-2xl border border-border bg-card p-3.5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_18px_36px_-26px_var(--glow)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 size-24 rounded-full bg-brand/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="transition-transform duration-300 ease-[var(--ease-spring)] group-hover:-rotate-3 group-hover:scale-105">
              <CompanyLogo company={{ name: c.name, domain: c.domain, logoUrl: c.logoUrl }} size={40} defer />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14px] font-semibold tracking-[-0.01em] transition-colors duration-200 group-hover:text-brand-text">{c.name}</span>
              <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                <span className="font-mono text-foreground/80 tabular">{formatCount(c.openJobs)}</span> open
                {c.tags[0] && <> · {companyTagLabel(c.tags[0])}</>}
              </span>
            </span>
            <ArrowUpRight className="size-4 shrink-0 text-subtle-foreground opacity-0 transition-[opacity,transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-text group-hover:opacity-100" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
