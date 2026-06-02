"use client";


import { QueryClientProvider } from "@tanstack/react-query";
import { getQueryClient } from '../../src/shared/lib/react-query/query-client';


export default function Providers({ children }: { children: React.ReactNode }) {
    const queryClient = getQueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}