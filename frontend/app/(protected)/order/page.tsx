"use client";

import dynamic from "next/dynamic";
import ProtectedRoute from "@/src/component/ProtectedRoute";
import Loading from "@/src/shared/ui/Loading";

const Orders = dynamic(() => import("@/src/features/order/Order"), {
  loading: () => <Loading text="Loading orders..." fullScreen />,
  ssr: false,
});

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["USER", "ADMIN"]}>
      <Orders />
    </ProtectedRoute>
  );
}
