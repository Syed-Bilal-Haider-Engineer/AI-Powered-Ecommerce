'use client';

import dynamic from 'next/dynamic';
import ProtectedRoute from '@/src/component/ProtectedRoute';
import Loading from '@/src/shared/ui/Loading';

const ProfilePage = dynamic(() => import('@/src/features/profile/Profile'), {
  loading: () => <Loading text="Loading profile..." />,
  ssr: false,
});

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={['USER', 'ADMIN']}>
      <ProfilePage />
    </ProtectedRoute>
  );
}
