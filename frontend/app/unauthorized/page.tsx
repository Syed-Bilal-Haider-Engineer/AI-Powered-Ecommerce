"use client";

import { useRouter } from "next/navigation";
import { ShieldAlert, ArrowLeft, Home } from "lucide-react";

export default function UnauthorizedPage() {
  const router = useRouter();

  return (
    <main className="flex h-screen w-full flex-col items-center justify-center bg-[#fcfaf7] px-6 text-center">
      <div className="flex flex-col items-center max-w-md">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 shadow-sm border border-amber-100">
          <ShieldAlert className="h-8 w-8" strokeWidth={1.5} />
        </div>
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700 mb-2">
          Error 403
        </span>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          Access Denied
        </h1>
        <p className="mt-4 text-base text-neutral-500 leading-relaxed">
          You do not have the required permissions to view this resource. If you think this is a mistake, please contact your administrator.
        </p>
        <div className="mt-10 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={() => router.back()}
            className="flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-700 shadow-sm transition hover:bg-neutral-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>
          
          <button
            onClick={() => router.push("/")}
            className="flex items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-black"
          >
            <Home className="h-4 w-4" />
            Return Home
          </button>
        </div>
      </div>
    </main>
  );
}