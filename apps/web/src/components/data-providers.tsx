"use client";

import { useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/next/app";

function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: { staleTime: 30_000, gcTime: 5 * 60_000, refetchOnWindowFocus: false, retry: 1 },
    },
  });
}

/**
 * Route-level data providers (React Query + nuqs URL state). Only the routes that run client queries or URL
 * state (search, companies, the lazily loaded command palette) mount these — the home page, job pages, /saved
 * and the legal pages never download or hydrate them.
 */
export function DataProviders({ children }: { children: ReactNode }): React.JSX.Element {
  const [queryClient] = useState(makeQueryClient);
  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>{children}</NuqsAdapter>
    </QueryClientProvider>
  );
}
