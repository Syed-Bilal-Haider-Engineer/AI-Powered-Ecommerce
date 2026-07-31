'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCurrentUser } from '@/src/features/auth/queries/auth.queries';
import Loading from '../shared/ui/Loading';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Array<'USER' | 'ADMIN'>;
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const router = useRouter();
  const { data: user, isLoading } = useCurrentUser();
  const isAuthenticated = !!user;
  const userRole = user?.role?.toUpperCase() as 'USER' | 'ADMIN' | undefined;
  const isAuthorized = !allowedRoles || (userRole && allowedRoles.includes(userRole));

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace('/login');
    } else if (!isAuthorized) {
      router.replace('/unauthorized');
    }
  }, [isAuthenticated, isAuthorized, isLoading, router]);

  if (isLoading) {
    return <Loading text="Verifying permissions..." />;
  }

  if (isAuthenticated && isAuthorized) {
    return <>{children}</>;
  }

  return null;
}
