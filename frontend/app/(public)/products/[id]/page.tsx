"use client";
import { useParams } from 'next/navigation'
import ProductDetailPage from "@/src/features/products/Product-details";

export default function Page() {
  const params = useParams();
  console.log("params==>", params)
  return <ProductDetailPage productId={params?.id} />;
}