"use client";

import dynamic from "next/dynamic";
import ProtectedRoute from "@/src/component/ProtectedRoute";
import Loading from "@/src/shared/ui/Loading";
import { useEffect } from "react";
import { useCurrentUser } from "@/src/features/auth/queries/auth.queries";
import { useRouter } from "next/navigation";

const Orders = dynamic(() => import("@/src/features/order/Order"), {
  loading: () => <Loading text="Loading orders..." />,
  ssr: false,
});

export default function Page() {
  const router = useRouter();
  const { data: user, isLoading: isUserLoading } = useCurrentUser();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace("/login");
    }
  }, [user, isUserLoading]);
  return (
    <ProtectedRoute allowedRoles={["USER", "ADMIN"]}>
      <Orders />
    </ProtectedRoute>
  );
}
