'use client';

import { AlertCircle, RefreshCw } from 'lucide-react';
import Button from './Button';

type ApiErrorStateProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
  isRetrying?: boolean;
};

export default function ApiErrorState({
  title = 'Unable to load data',
  message = 'The store API is unreachable. Check that the backend is running and NEXT_PUBLIC_API_URL is configured correctly.',
  onRetry,
  isRetrying = false,
}: ApiErrorStateProps) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-dashed border-red-200 bg-white px-8 py-12 text-center shadow-sm">
      <div className="mb-4 rounded-full bg-red-50 p-3 text-red-500">
        <AlertCircle size={28} aria-hidden="true" />
      </div>
      <h2 className="text-lg font-semibold text-neutral-900">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-neutral-500">{message}</p>
      {onRetry && (
        <Button
          type="button"
          onClick={onRetry}
          loading={isRetrying}
          className="mt-6 inline-flex items-center gap-2"
        >
          <RefreshCw size={16} aria-hidden="true" />
          Try again
        </Button>
      )}
    </div>
  );
}
