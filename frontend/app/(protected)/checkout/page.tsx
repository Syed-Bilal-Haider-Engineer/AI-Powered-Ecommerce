"use client";

import dynamic from "next/dynamic";
import StripeProvider from "@/app/_providers/StripeProvider";
import ProtectedRoute from "@/src/component/ProtectedRoute";
import Loading from "@/src/shared/ui/Loading";

const CheckoutPage = dynamic(
  () => import("@/src/features/checkout/Checkout"),
  {
    loading: () => <Loading text="Loading checkout..." />,
    ssr: false,
  }
);

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={["USER", "ADMIN"]}>
      <StripeProvider>
        <CheckoutPage />
      </StripeProvider>
    </ProtectedRoute>
  );
}