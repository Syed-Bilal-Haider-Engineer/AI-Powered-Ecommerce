"use client";

import { Suspense, useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useAuthState } from "@/src/hooks/useAuthState";
import { getRedirectPath } from "@/src/hooks/useAuthRedirect";
import Loading from "@/src/shared/ui/Loading";

const Signup = dynamic(
  () => import("@/src/features/auth/signup/Signup"),
  {
    loading: () => <Loading text="Loading signup..." fullScreen />,
    ssr: false,
  }
);

function SignupPageContent() {
  const router = useRouter();
  const { status, user } = useAuthState();

  useEffect(() => {
    if (status !== 'authenticated' || !user) return;
    router.replace(getRedirectPath('/'));
  }, [status, user, router]);

  if (status === 'loading') {
    return <Loading fullScreen text="Checking session..." />;
  }

  if (status === 'authenticated') {
    return <Loading fullScreen text="Redirecting..." />;
  }

  return (
    <main className="h-screen">
      <Signup />
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<Loading fullScreen text="Loading signup..." />}>
      <SignupPageContent />
    </Suspense>
  );
}
