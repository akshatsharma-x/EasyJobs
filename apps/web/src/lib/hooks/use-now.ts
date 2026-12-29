"use client";

import { useSyncExternalStore } from "react";

let now = Date.now();
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (!timer) {
    timer = setInterval(() => {
      now = Date.now();
      for (const l of listeners) l();
    }, 30_000);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

/**
 * Shared clock that ticks every 30 s (relative times stay fresh without per-card timers).
 * The server snapshot is read at render time (`Date.now()`), not module load: a long-running server would
 * otherwise stamp every server-rendered "5m ago" with its own start time. During hydration React calls the
 * server snapshot as well, so the first client render is within seconds of the server render.
 */
export function useNow(serverNow?: number): number {
  return useSyncExternalStore(
    subscribe,
    () => now,
    () => serverNow ?? Date.now(),
  );
}
