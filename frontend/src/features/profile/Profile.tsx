'use client';

import { LayoutDashboard, LogOut, Mail, Shield, User as UserIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCurrentUser, useLogout } from '@/src/features/auth/queries/auth.queries';
import Button from '@/src/shared/ui/Button';
import Loading from '@/src/shared/ui/Loading';

export default function ProfilePage() {
  const router = useRouter();
  const { data: user, isLoading } = useCurrentUser();
  const logoutMutation = useLogout();

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      router.replace('/login');
    } catch {
      router.replace('/login');
    }
  };

  if (isLoading) {
    return <Loading text="Loading profile..." fullScreen />;
  }

  if (!user) {
    return null;
  }

  const roleLabel = user.role?.toUpperCase() === 'ADMIN' ? 'Administrator' : 'Customer';

  return (
    <main className="min-h-screen bg-[#fcfaf7] px-6 py-14">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
            Account
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-neutral-900">My Profile</h1>
          <p className="mt-3 text-neutral-500">
            Manage your account details and session.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-neutral-100 bg-white shadow-sm">
          <div className="border-b border-neutral-100 bg-neutral-50 px-8 py-8">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <UserIcon size={28} aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-neutral-900">{user.name}</h2>
                <p className="text-sm text-neutral-500">{roleLabel}</p>
              </div>
            </div>
          </div>

          <div className="space-y-1 px-8 py-6">
            <div className="flex items-center gap-3 rounded-2xl px-4 py-4 text-sm text-neutral-700">
              <Mail size={18} className="text-neutral-400" aria-hidden="true" />
              <div>
                <p className="text-xs uppercase tracking-wide text-neutral-400">Email</p>
                <p className="font-medium text-neutral-900">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl px-4 py-4 text-sm text-neutral-700">
              <Shield size={18} className="text-neutral-400" aria-hidden="true" />
              <div>
                <p className="text-xs uppercase tracking-wide text-neutral-400">Role</p>
                <p className="font-medium text-neutral-900">{roleLabel}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-neutral-100 px-8 py-6 sm:flex-row">
            {user.role?.toUpperCase() === 'ADMIN' && (
              <Link
                href="/admin"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
              >
                <LayoutDashboard size={16} aria-hidden="true" />
                Admin dashboard
              </Link>
            )}

            <Link
              href="/order"
              className="inline-flex items-center justify-center rounded-xl border border-neutral-200 px-5 py-3 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-50"
            >
              View orders
            </Link>

            <Button
              type="button"
              variant="danger"
              onClick={handleLogout}
              loading={logoutMutation.isPending}
              className="inline-flex items-center justify-center gap-2"
            >
              <LogOut size={16} aria-hidden="true" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
