"use client";

/**
 * Run `fn` when the main thread is idle (after first paint / hydration), or after a fallback delay.
 * Returns a cleanup that cancels a run that has not happened yet. For live streams and other non-critical
 * subscriptions that should never compete with hydration on slow phones.
 */
export function whenIdle(fn: () => void, fallbackMs = 1500, timeoutMs = 4000): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(fn, { timeout: timeoutMs });
    return () => window.cancelIdleCallback(id);
  }
  const t = setTimeout(fn, fallbackMs);
  return () => clearTimeout(t);
}
