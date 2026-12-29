import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSearch } from "@/components/home/hero-search";
import { Button } from "@/components/ui/button";

export default function NotFound(): React.JSX.Element {
  return (
    <div className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-dots pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px]" />
      <div className="container-page grid min-h-[64dvh] place-items-center py-20">
        <div className="w-full max-w-xl text-center">
          <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.18em] text-brand-text">404</p>
          <h1 className="mt-3 text-[32px] font-semibold tracking-[-0.04em] sm:text-[42px]">This page isn&apos;t hiring.</h1>
          <p className="mx-auto mt-3 max-w-md text-[15px] text-muted-foreground">
            The link may be old, or the job may have been removed. Try a search instead.
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">
            <HeroSearch />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sm">
            <Button asChild size="md">
              <Link href="/jobs" prefetch={false}>
                Browse all jobs <ArrowRight className="size-3.5" />
              </Link>
            </Button>
            <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
            {[
              ["/internships", "Internships"],
              ["/freshers", "Fresher jobs"],
              ["/companies", "Companies"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                prefetch={false}
                className="font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
