"use client";

import dynamic from "next/dynamic";
import ProtectedRoute from "@/src/component/ProtectedRoute";
import Loading from "@/src/shared/ui/Loading";

const AdminDashboard = dynamic(
  () => import("@/src/features/admin/Admin"),
  {
    loading: () => <Loading text="Loading Dashboard..." />,
    ssr: false,
  }
);

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AdminDashboard />
    </ProtectedRoute>
  );
}