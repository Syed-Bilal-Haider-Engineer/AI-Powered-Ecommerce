"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "@/src/features/auth/queries/auth.queries";
import Loading from "@/src/shared/ui/Loading";

const Signup = dynamic(
  () => import("@/src/features/auth/signup/Signup"),
  {
    loading: () => <Loading text="Loading signup..." />,
    ssr: false,
  }
);

export default function Page() {
  const router = useRouter();
  const { data: user, isLoading } = useCurrentUser();

  useEffect(() => {
    if (!isLoading && user) {
      router.replace("/");
    }
  }, [user, isLoading, router]);

  if (isLoading || user) {
    return <Loading fullScreen />;
  }

  return (
    <main className="h-screen">
      <Signup />
    </main>
  );
}