'use client';

import { AlertTriangle } from 'lucide-react';
import { useApiHealth } from '@/src/hooks/useApiHealth';
import { getApiBaseUrl } from '@/src/shared/lib/api/client';

export default function ApiStatusBanner() {
  const { isError, isLoading } = useApiHealth();
  const apiUrl = getApiBaseUrl();

  if (isLoading || !isError) {
    return null;
  }

  return (
    <div
      role="status"
      className="border-b border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
    >
      <div className="mx-auto flex max-w-7xl items-start gap-3">
        <AlertTriangle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
        <p>
          <span className="font-semibold">Store API unavailable.</span>{' '}
          Product, login, and checkout features need a running backend.
          {apiUrl ? (
            <>
              {' '}
              Expected API: <code className="rounded bg-amber-100 px-1.5 py-0.5">{apiUrl}</code>
            </>
          ) : (
            <> Set <code className="rounded bg-amber-100 px-1.5 py-0.5">NEXT_PUBLIC_API_URL</code> in Vercel.</>
          )}
        </p>
      </div>
    </div>
  );
}
