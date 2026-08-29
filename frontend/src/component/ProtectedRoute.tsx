'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthState } from '@/src/hooks/useAuthState';
import Loading from '../shared/ui/Loading';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Array<'USER' | 'ADMIN'>;
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { status, user } = useAuthState();

  const userRole = user?.role?.toUpperCase() as 'USER' | 'ADMIN' | undefined;
  const isAuthorized =
    !allowedRoles || (userRole && allowedRoles.includes(userRole));

  useEffect(() => {
    if (status === 'loading') return;

    if (status === 'unauthenticated') {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    if (status === 'authenticated' && !isAuthorized) {
      router.replace('/unauthorized');
    }
  }, [status, isAuthorized, pathname, router]);

  if (status === 'loading') {
    return <Loading text="Verifying permissions..." fullScreen />;
  }

  if (status === 'authenticated' && isAuthorized) {
    return <>{children}</>;
  }

  return <Loading text="Redirecting..." fullScreen />;
}
