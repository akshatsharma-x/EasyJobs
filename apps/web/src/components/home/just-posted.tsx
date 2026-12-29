import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { JobListItem } from "@easyjobs/contract";
import { LiveDot } from "@/components/live-dot";
import { JustPostedLive } from "./just-posted-live";

/** Newest jobs, server-rendered and animated live (CSS + Web Animations; no animation library on the home route). */
export function JustPosted({ initial }: { initial: JobListItem[] }): React.JSX.Element {
  return (
    <section aria-labelledby="just-posted" className="rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 id="just-posted" className="flex items-center gap-2.5 text-[15px] font-semibold">
          <LiveDot />
          Just posted
        </h2>
        <Link
          href="/jobs?sort=newest"
          prefetch={false}
          className="inline-flex items-center gap-1 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          View all <ArrowRight className="size-3.5" />
        </Link>
      </div>
      <JustPostedLive initial={initial} />
    </section>
  );
}
