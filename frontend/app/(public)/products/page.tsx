"use client";

import dynamic from "next/dynamic";
import Loading from "@/src/shared/ui/Loading";

const Product = dynamic(
  () => import("@/src/features/products/Product"),
  {
    loading: () => <Loading text="Loading products..." />,
    ssr: false,
  }
);

export default function Page() {
  return <Product />;
}