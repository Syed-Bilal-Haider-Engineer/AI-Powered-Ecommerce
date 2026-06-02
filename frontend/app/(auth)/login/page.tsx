"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "@/src/features/auth/queries/auth.queries";
import Loading from "@/src/shared/ui/Loading";

const Login = dynamic(
  () => import("@/src/features/auth/login/Login"),
  {
    loading: () => <Loading text="Loading login..." />,
    ssr: false,
  }
);

export default function Page() {
  const router = useRouter();
  const { data: user, isLoading } = useCurrentUser();

  useEffect(() => {
    if (user) {
      router.replace("/");
    }
  }, [user, router]);

  if (isLoading) {
    return <Loading fullScreen />;
  }

  if (user) {
    return <Loading fullScreen text="Redirecting..." />;
  }

  return (
    <div className="h-screen">
      <Login />
    </div>
  );
}