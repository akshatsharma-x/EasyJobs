"use client";

import { useEffect, useState } from "react";
import type { StatsResponse } from "@easyjobs/contract";
import { LiveDot } from "@/components/live-dot";
import { NumberTicker } from "@/components/number-ticker";
import { api } from "@/lib/api";
import { formatRelativeTime } from "@/lib/format";
import { useNow } from "@/lib/hooks/use-now";
import { whenIdle } from "@/lib/idle";

type LiveStats = Pick<StatsResponse, "totalOpen" | "newLastHour" | "newLast24h" | "lastUpdatedAt">;

/**
 * Hero live stats. The counters count up once on first paint and then tick on every SSE `stats` update
 * (NumberTicker reserves its final width in `ch`, so the numbers never shift the row). The subscription starts
 * when the page is idle so it never competes with hydration.
 */
export function LiveStrip({ initial }: { initial: LiveStats }): React.JSX.Element {
  const [stats, setStats] = useState<LiveStats>(initial);
  const now = useNow();
  useEffect(() => whenIdle(() => api.subscribe({}, (e) => e.type === "stats" && setStats(e.stats))), []);
  const updated = stats.lastUpdatedAt ? formatRelativeTime(stats.lastUpdatedAt, now) : null;
  return (
    <div
      className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl border border-border bg-card/80 px-4 py-2.5 text-[13px] text-muted-foreground shadow-sm backdrop-blur sm:gap-x-6 sm:px-5"
      data-testid="live-strip"
    >
      <span className="inline-flex items-center gap-2">
        <LiveDot />
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-live-foreground">Live</span>
      </span>
      <span aria-hidden="true" className="h-3.5 w-px bg-border" />
      <span className="inline-flex items-baseline gap-1.5">
        <NumberTicker value={stats.totalOpen} countOnMount className="font-mono text-[15px] font-semibold leading-none text-foreground" />
        <span>open roles</span>
      </span>
      <span aria-hidden="true" className="hidden h-3.5 w-px bg-border sm:block" />
      <span className="inline-flex items-baseline gap-1.5">
        <NumberTicker value={stats.newLast24h} countOnMount className="font-mono text-[15px] font-semibold leading-none text-foreground" />
        <span>new today</span>
      </span>
      {updated && (
        <>
          <span aria-hidden="true" className="hidden h-3.5 w-px bg-border lg:block" />
          <span className="hidden lg:inline" suppressHydrationWarning>
            updated {updated}
          </span>
        </>
      )}
    </div>
  );
}
