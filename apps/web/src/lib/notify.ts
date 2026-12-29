"use client";

import type { ExternalToast } from "sonner";

/**
 * Lazy toast API: sonner is loaded on first use instead of shipping in every page's initial JS.
 * The <Toaster/> is mounted on demand too (Providers listens for TOASTER_EVENT), so pages that never show a toast —
 * every first visit — download neither sonner chunk.
 */
let sonner: Promise<typeof import("sonner")> | undefined;
const load = (): Promise<typeof import("sonner")> => (sonner ??= import("sonner"));

const TOASTER_EVENT = "easyjobs:toaster-needed";

function announce(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(TOASTER_EVENT));
}

/** Subscribe to the first toast request; used by Providers to mount <Toaster/> lazily. */
export function onToasterNeeded(cb: () => void): () => void {
  window.addEventListener(TOASTER_EVENT, cb);
  return () => window.removeEventListener(TOASTER_EVENT, cb);
}

export const notify = {
  message(title: string, options?: ExternalToast): void {
    announce();
    void load().then((m) => m.toast(title, options));
  },
  success(title: string, options?: ExternalToast): void {
    announce();
    void load().then((m) => m.toast.success(title, options));
  },
  error(title: string, options?: ExternalToast): void {
    announce();
    void load().then((m) => m.toast.error(title, options));
  },
};
