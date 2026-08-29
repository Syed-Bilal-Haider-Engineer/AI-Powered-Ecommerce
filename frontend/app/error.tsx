"use client";

import { AlertCircle } from "lucide-react";
import Button from "@/src/shared/ui/Button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf9f7] px-6">
      <div className="max-w-md rounded-3xl border border-neutral-100 bg-white p-10 text-center shadow-lg">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
          <AlertCircle size={24} aria-hidden="true" />
        </div>
        <h2 className="text-xl font-semibold text-neutral-900">Something went wrong</h2>
        <p className="mt-2 text-sm text-neutral-500">{error.message}</p>
        <Button type="button" onClick={() => reset()} className="mt-6">
          Try again
        </Button>
      </div>
    </div>
  );
}
