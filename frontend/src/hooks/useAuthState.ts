'use client';

import { getAccessToken } from '@/src/shared/lib/api/client';
import { User } from '@/src/@types/auth';
import { useCurrentUser } from '@/src/features/auth/queries/auth.queries';

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

export function useAuthState(): {
  status: AuthStatus;
  user: User | null;
  isAdmin: boolean;
} {
  const { data: user, isPending, isFetching } = useCurrentUser();
  const hasToken = typeof window !== 'undefined' && !!getAccessToken();

  if (isPending || (isFetching && hasToken && !user)) {
    return { status: 'loading', user: null, isAdmin: false };
  }

  if (user) {
    return {
      status: 'authenticated',
      user,
      isAdmin: user.role?.toUpperCase() === 'ADMIN',
    };
  }

  return { status: 'unauthenticated', user: null, isAdmin: false };
}
