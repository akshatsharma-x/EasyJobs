import { Briefcase, Building2, GraduationCap, Radar } from "lucide-react";
import type { StatsResponse } from "@easyjobs/contract";
import { NumberTicker } from "@/components/number-ticker";
import { cn } from "@/lib/cn";

const TONES = [
  "bg-brand-soft text-brand-text",
  "bg-[#6d28d9]/10 text-[#6d28d9] dark:bg-[#c4b5fd]/10 dark:text-[#c4b5fd]",
  "bg-[#0369a1]/10 text-[#0369a1] dark:bg-[#7dd3fc]/10 dark:text-[#7dd3fc]",
  "bg-live-soft text-live-foreground",
];

/** "By the numbers" strip: four live counters that tick up on first paint. */
export function StatsBand({ stats }: { stats: Pick<StatsResponse, "totalOpen" | "byLevel" | "companies" | "sources"> }): React.JSX.Element {
  const items = [
    { icon: Briefcase, value: stats.totalOpen, suffix: "", label: "Open roles right now" },
    { icon: GraduationCap, value: stats.byLevel.intern + stats.byLevel.fresher, suffix: "", label: "Internships & fresher roles" },
    { icon: Building2, value: stats.companies, suffix: "+", label: "Companies with open roles" },
    { icon: Radar, value: stats.sources.length, suffix: "", label: "Sources watched around the clock" },
  ];
  return (
    <section aria-label="EasyJobs by the numbers" className="reveal">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-1.5 shadow-sm">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
        <dl className="grid grid-cols-2 gap-1.5 lg:grid-cols-4">
          {items.map(({ icon: Icon, value, suffix, label }, i) => (
            <div key={label} className="group relative rounded-[18px] px-5 py-6 transition-colors duration-300 hover:bg-surface sm:px-6">
              <dt className="flex items-center gap-2 text-[13px] leading-snug text-muted-foreground">
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-lg transition-transform duration-300 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110", TONES[i])}>
                  <Icon className="size-3.5" />
                </span>
                {label}
              </dt>
              <dd className="mt-4 flex items-baseline gap-0.5 font-mono text-[32px] font-semibold leading-none tracking-[-0.03em] sm:text-[38px]">
                <NumberTicker value={value} countOnMount className="text-foreground" />
                {suffix && <span aria-hidden="true" className="text-[0.8em] font-bold text-brand-text">{suffix}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
