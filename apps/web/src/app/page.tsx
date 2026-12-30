import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DEFAULT_SEARCH_QUERY } from "@easyjobs/contract";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { LiveDot } from "@/components/live-dot";
import { cn } from "@/lib/cn";
import { QUICK_CHIPS } from "@/lib/presets";
import { HeroSearch } from "@/components/home/hero-search";
import { HeroAmbient } from "@/components/home/hero-ambient";
import { HeroFloatingJobs } from "@/components/home/hero-floating";
import { LiveStrip } from "@/components/home/live-strip";
import { LogoMarquee } from "@/components/home/logo-marquee";
import { StatsBand } from "@/components/home/stats-band";
import { JustPosted } from "@/components/home/just-posted";
import { HowItWorks } from "@/components/home/how-it-works";
import { CategoryBento } from "@/components/home/category-bento";
import { TopCompanies } from "@/components/home/top-companies";
import { BatchBand } from "@/components/home/batch-band";
import { CtaBand } from "@/components/home/cta-band";
import { MascotGreeting } from "@/components/home/mascot-greeting";
import { MascotJourney } from "@/components/home/mascot-journey";

export const dynamic = "force-dynamic";

function SectionHeading({
  id,
  eyebrow,
  title,
  sub,
  href,
  cta,
  reveal = true,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  sub?: string;
  href?: string;
  cta?: string;
  reveal?: boolean;
}): React.JSX.Element {
  return (
    <div className={cn("mb-7 flex items-end justify-between gap-6", reveal && "reveal")}>
      <div>
        {eyebrow && (
          <p className="mb-2 inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-brand-text">
            <span aria-hidden="true" className="h-px w-5 bg-gradient-to-r from-brand to-transparent" />
            {eyebrow}
          </p>
        )}
        <h2 id={id} className="text-[24px] font-semibold tracking-[-0.03em] sm:text-[30px]">
          {title}
        </h2>
        {sub && <p className="mt-2 text-[15px] text-muted-foreground">{sub}</p>}
      </div>
      {href && (
        <Link
          href={href}
          prefetch={false}
          className="group inline-flex shrink-0 items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {cta} <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export default async function HomePage(): Promise<React.JSX.Element> {
  const [stats, latest, companies] = await Promise.all([
    api.stats(),
    api.searchJobs({ ...DEFAULT_SEARCH_QUERY, sort: "newest", pageSize: 6 }),
    // 12 companies feed the logo marquee (rendered twice for the seamless loop) and the top-companies grid.
    api.companies({ pageSize: 12 }),
  ]);
  // Top skills for the two feature tiles of the bento.
  const featured = latest.facets.category.filter((b) => b.value !== "other").slice(0, 2);
  const featuredSkills = await Promise.all(
    featured.map((b) =>
      api
        .searchJobs({ ...DEFAULT_SEARCH_QUERY, category: [b.value as never], pageSize: 1 })
        .then((r) => [b.value, r.facets.skills.slice(0, 5).map((x) => x.label)] as const)
        .catch(() => [b.value, [] as string[]] as const),
    ),
  );

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <HeroAmbient />
        <div className="container-page relative pb-14 pt-14 sm:pb-20 sm:pt-24">
          <HeroFloatingJobs jobs={latest.data} />
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-1 flex justify-center xl:hidden">
              <MascotGreeting idPrefix="hi-inline" className="w-[118px] sm:w-[138px]" />
            </div>
            <div className="mb-6 flex animate-fade-up justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-card/70 px-3.5 py-1.5 text-[12.5px] font-medium text-foreground/80 shadow-xs backdrop-blur">
                <LiveDot />
                <span>
                  <span className="font-semibold text-foreground">Live</span> · New roles appear within minutes
                </span>
              </span>
            </div>
            <h1 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.04em] sm:text-[52px] sm:leading-[1.03] lg:text-[64px]">
              Every internship and job.
              <br />
              The <span className="text-aurora">minute</span> it&apos;s posted.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-muted-foreground sm:text-[18px]">
              We scan 1,000+ official career sites and top job boards every few minutes.
            </p>
          </div>
          <div className="relative mx-auto mt-9 max-w-3xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-4 -inset-y-3 rounded-[30px] bg-gradient-to-r from-brand/20 via-[#7c5cff]/15 to-[#0ea5e9]/20 opacity-70 blur-2xl"
            />
            <div className="relative">
              <HeroSearch />
            </div>
          </div>
          <div className="mx-auto max-w-4xl">
            <nav
              aria-label="Quick filters"
              className="scroll-quiet -mx-4 mt-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [mask-image:linear-gradient(to_right,#000_86%,transparent)] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0 sm:[mask-image:none]"
            >
              {QUICK_CHIPS.map((chip) => (
                <Link
                  key={chip.label}
                  href={chip.href}
                  prefetch={false}
                  className="inline-flex h-8 shrink-0 snap-start items-center rounded-full border border-border bg-background/80 px-3.5 text-[13px] font-medium text-foreground/80 backdrop-blur transition-[border-color,color,transform] duration-200 ease-[var(--ease-spring)] hover:-translate-y-px hover:border-border-strong hover:text-foreground active:scale-95 sm:shrink"
                >
                  {chip.label}
                </Link>
              ))}
            </nav>
            <div className="mt-7 flex justify-center">
              <LiveStrip initial={{ totalOpen: stats.totalOpen, newLastHour: stats.newLastHour, newLast24h: stats.newLast24h, lastUpdatedAt: stats.lastUpdatedAt }} />
            </div>
          </div>
          <div
            id="mascot-hero-anchor"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[44px] right-3 hidden h-[212px] w-[222px] xl:block min-[1400px]:h-[236px] min-[1400px]:w-[248px]"
          >
            <MascotGreeting idPrefix="hi-static" className="hidden h-full w-full motion-reduce:block" />
          </div>
        </div>
        <MascotJourney />
        <div className="relative border-t border-border bg-background/60 py-5">
          <LogoMarquee companies={companies.data} />
        </div>
      </section>

      <div className="container-page grid gap-16 pt-12 sm:gap-24 sm:pt-14">
        <StatsBand stats={stats} />

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start lg:gap-10">
          <div className="reveal order-2 lg:order-1 lg:pt-4">
            <SectionHeading
              eyebrow="Live feed"
              title="Fresh off the career pages"
              sub="New roles land here seconds after we spot them — official sites first, duplicates merged."
              reveal={false}
            />
            <ul className="mt-7 grid gap-4 text-[14.5px] text-muted-foreground">
              {[
                ["Official first", "Each listing links to the company's own careers page whenever one exists."],
                ["One role, one card", "The same job found on five sites shows up once, with every source listed."],
              ].map(([title, body]) => (
                <li key={title} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                  <span>
                    <span className="font-medium text-foreground">{title}.</span> {body}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-2">
              <Button asChild size="lg" className="group">
                <Link href="/jobs" prefetch={false}>
                  Browse all jobs <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <a href="#how-it-works">How it works</a>
              </Button>
            </div>
          </div>
          <div className="order-1 min-w-0 lg:order-2">
            <JustPosted initial={latest.data} />
          </div>
        </div>

        <HowItWorks />

        <section aria-labelledby="categories">
          <SectionHeading id="categories" eyebrow="Explore" title="Browse by category" sub="Counts update live as roles open and close." href="/jobs" cta="All jobs" />
          <CategoryBento buckets={latest.facets.category} skills={Object.fromEntries(featuredSkills)} />
        </section>

        <section aria-labelledby="top-companies-h">
          <SectionHeading
            id="top-companies-h"
            eyebrow="Who's hiring"
            title="Top companies hiring"
            sub="Big tech, unicorns, GCCs and Indian IT — straight from their career sites."
            href="/companies"
            cta="All companies"
          />
          <TopCompanies companies={companies.data.slice(0, 8)} />
        </section>

        <BatchBand buckets={latest.facets.batch} />

        <CtaBand />
      </div>
    </>
  );
}
