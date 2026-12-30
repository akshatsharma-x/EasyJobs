import type { CSSProperties } from "react";
import { Building2, Radar, ShieldCheck } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: Radar,
    title: "We scan the career pages",
    body: "1,000+ official career sites and job boards — Greenhouse, Lever, Ashby, Workday, SuccessFactors, LinkedIn and more — are checked every few minutes.",
  },
  {
    n: "02",
    icon: Building2,
    title: "Duplicates become one clean card",
    body: "The same role found on five sites shows up once, with salary, experience, batch and location normalised — and every source listed underneath.",
  },
  {
    n: "03",
    icon: ShieldCheck,
    title: "You apply on the official page",
    body: "Every card links straight to the company's own posting. No redirects, no fees and no account needed — your tracker lives in this browser.",
  },
];

/** Three-step explainer under the live feed (server component, CSS-only reveal + hover). */
export function HowItWorks(): React.JSX.Element {
  return (
    <section aria-labelledby="how-it-works" className="relative">
      <div className="mb-8 max-w-2xl">
        <p className="reveal mb-2 inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-brand-text">
          <span aria-hidden="true" className="h-px w-5 bg-gradient-to-r from-brand to-transparent" />
          How it works
        </p>
        <h2 id="how-it-works" className="reveal text-[24px] font-semibold tracking-[-0.03em] sm:text-[30px]">
          Three steps between you and the apply button.
        </h2>
      </div>
      <ol className="relative grid gap-4 md:grid-cols-3">
        <span aria-hidden="true" className="pointer-events-none absolute left-[16%] right-[16%] top-[54px] hidden h-px bg-gradient-to-r from-transparent via-border-strong to-transparent md:block" />
        {STEPS.map(({ n, icon: Icon, title, body }, i) => (
          <li key={n} className="reveal reveal-stagger h-full" style={{ "--i": i } as CSSProperties}>
            <div className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_22px_46px_-28px_var(--glow)]">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-soft text-brand-text transition-transform duration-300 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="size-5" />
                </span>
                <span className="bg-gradient-to-br from-brand to-[#6d28d9] bg-clip-text font-mono text-[30px] font-bold leading-none tracking-[-0.04em] text-transparent dark:from-[#8aa8ff] dark:to-[#c4b5fd]">
                  {n}
                </span>
              </div>
              <h3 className="mt-5 text-[16px] font-semibold tracking-[-0.015em]">{title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
