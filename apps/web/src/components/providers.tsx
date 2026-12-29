"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { useRehydrateSavedStore } from "@/lib/hooks/use-hydrated";
import { onToasterNeeded } from "@/lib/notify";
import dynamic from "next/dynamic";

// Toasts are only ever triggered by user actions, so the sonner UI chunk loads on the first notification.
const Toaster = dynamic(() => import("@/components/ui/toaster").then((m) => m.Toaster), { ssr: false });

function LazyToaster(): React.JSX.Element | null {
  const [needed, setNeeded] = useState(false);
  useEffect(() => {
    if (needed) return;
    return onToasterNeeded(() => setNeeded(true));
  }, [needed]);
  return needed ? <Toaster /> : null;
}

/** Root providers: theme, the saved-jobs store rehydration and the on-demand toaster. */
export function Providers({ children }: { children: ReactNode }): React.JSX.Element {
  useRehydrateSavedStore();
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
      <LazyToaster />
    </ThemeProvider>
  );
}
