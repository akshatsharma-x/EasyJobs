"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { JobListItem } from "@easyjobs/contract";
import { api } from "@/lib/api";
import { whenIdle } from "@/lib/idle";
import { JUST_POSTED_MAX, JustPostedRow } from "./just-posted-row";

/**
 * Live "Just posted" list. New jobs from the stream slide in on top (CSS keyframe + a live-soft flash) while
 * the rows below glide down via a small FLIP pass with the Web Animations API. It is server-rendered and uses no
 * animation library: motion/react was 48 KB gzipped and seconds of main-thread work on throttled mobile.
 */
export function JustPostedLive({ initial }: { initial: JobListItem[] }): React.JSX.Element {
  const [jobs, setJobs] = useState(initial.slice(0, JUST_POSTED_MAX));
  const [fresh, setFresh] = useState<ReadonlySet<string>>(() => new Set());
  const listRef = useRef<HTMLUListElement>(null);
  const tops = useRef<Map<string, number>>(new Map());

  // Subscribe once the page is idle so the live stream never competes with first paint or hydration.
  useEffect(
    () =>
      whenIdle(() =>
        api.subscribe({}, (e) => {
          if (e.type !== "job") return;
          // Record where the rows are now — the FLIP pass in useLayoutEffect moves them from here to their new spot.
          const ul = listRef.current;
          if (ul) tops.current = new Map([...ul.children].map((li) => [((li as HTMLElement).dataset.rowId ?? ""), li.getBoundingClientRect().top]));
          setJobs((list) => (list.some((j) => j.id === e.job.id) ? list : [e.job, ...list].slice(0, JUST_POSTED_MAX)));
          setFresh((s) => new Set(s).add(e.job.id));
        }),
      ),
    [],
  );

  useLayoutEffect(() => {
    const ul = listRef.current;
    const before = tops.current;
    if (!ul || before.size === 0) return;
    tops.current = new Map();
    if (typeof ul.animate !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (const li of ul.children) {
      const el = li as HTMLElement;
      const prev = before.get(el.dataset.rowId ?? "");
      if (prev === undefined) continue; // the new row animates in with its CSS keyframe
      const delta = prev - el.getBoundingClientRect().top;
      if (Math.abs(delta) < 1) continue;
      el.animate([{ transform: `translateY(${delta}px)` }, { transform: "none" }], {
        duration: 340,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      });
    }
  }, [jobs]);

  return (
    <ul ref={listRef} className="divide-y divide-border" aria-live="polite" data-testid="just-posted-list">
      {jobs.map((job) => (
        <li key={job.id} data-row-id={job.id} className={fresh.has(job.id) ? "jp-fresh" : undefined}>
          <JustPostedRow job={job} />
        </li>
      ))}
    </ul>
  );
}
