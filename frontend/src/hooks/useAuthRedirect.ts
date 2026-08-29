'use client';

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';

export const isSafeRedirect = (path: string | null | undefined): path is string => {
  if (!path) return false;
  return path.startsWith('/') && !path.startsWith('//');
};

/** Read redirect target synchronously from the URL (avoids flashing to home). */
export function getRedirectPath(fallback = '/') {
  if (typeof window === 'undefined') return fallback;

  const param = new URLSearchParams(window.location.search).get('redirect');
  return isSafeRedirect(param) ? param : fallback;
}

export function useAuthRedirect(fallback = '/') {
  const searchParams = useSearchParams();

  return useMemo(() => {
    const param = searchParams.get('redirect');
    return isSafeRedirect(param) ? param : getRedirectPath(fallback);
  }, [searchParams, fallback]);
}
