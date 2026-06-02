"use client";
import { useParams } from 'next/navigation'
import ProductDetailPage from "@/src/features/products/Product-details";

export default function Page() {
  const params = useParams();
  return <ProductDetailPage productId={Number(params?.id)} />;
}