import Link from "next/link";
import { ArrowRight, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MascotByeScene } from "./mascot-bye-scene";

/** Closing cobalt call-to-action with gradient, dots, rings and the mascot's goodbye office scene. */
export function CtaBand(): React.JSX.Element {
  return (
    <section className="reveal relative isolate overflow-hidden rounded-3xl bg-brand px-6 py-12 text-white sm:px-12 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_15%_20%,rgba(255,255,255,0.22),transparent_60%),radial-gradient(50%_70%_at_90%_10%,rgba(124,206,255,0.28),transparent_60%),linear-gradient(120deg,#2b5cff_0%,#1f4ef0_45%,#173bc4_100%)]"
      />
      <div aria-hidden="true" className="cta-dots pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 -z-10 size-72 rounded-full border border-white/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-6 -top-12 -z-10 size-40 rounded-full border border-white/20" />

      <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-center">
        <div>
          <div className="max-w-xl">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-white">Never refresh a careers page again</p>
            <h2 className="mt-3 text-[28px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[38px]">
              New roles land every few minutes. Be first to apply.
            </h2>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/90">
              Open the live feed for every internship and job, or bookmark the ones you like and track them from saved to
              offer — all in this browser, no account needed.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button asChild size="lg" className="group h-12 rounded-xl bg-white px-6 text-[15px] text-[#1f3fd6] shadow-lg shadow-black/10 hover:bg-white/90">
              <Link href="/jobs" prefetch={false}>
                Browse all jobs <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="h-12 rounded-xl border border-white/25 bg-white/10 px-5 text-[15px] text-white hover:bg-white/20 hover:text-white"
            >
              <Link href="/saved" prefetch={false}>
                <Bookmark className="size-4" /> Open saved jobs
              </Link>
            </Button>
          </div>
        </div>
        <MascotByeScene />
      </div>
    </section>
  );
}
