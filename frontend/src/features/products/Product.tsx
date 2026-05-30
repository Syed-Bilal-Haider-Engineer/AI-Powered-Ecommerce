"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import  Card  from "../../shared/ui/Card";
import { useProducts } from "./queries/product.queries";

export default function Product() {
  const router = useRouter();

  const { data: products, isLoading } = useProducts();

  const handleClick = (slug: any) => {
    router.push(`/products?category=${slug}`);
  };

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center text-neutral-500">
        Loading products...
      </div>
    );
  }

  return (
    <main className="bg-[#fcfaf7]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
              Curated Collection
            </div>

            <h1 className="font-serif text-5xl font-bold tracking-tight text-neutral-900">
              The Collection
            </h1>

            <p className="mt-4 text-lg text-neutral-500">
              {products?.length ?? 0} timeless pieces for modern living
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-600 shadow-sm">
            Showing {products?.length ?? 0} products
          </div>
        </div>

        <div className="mb-10 rounded-[28px] border border-neutral-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Search products..."
                className="h-14 w-full rounded-2xl border border-neutral-200 bg-neutral-50 pl-12 pr-4 text-sm text-neutral-900 outline-none transition-all focus:border-neutral-900 focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-3">
              <button className="flex h-14 items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-5 text-sm font-medium text-neutral-700">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
            </div>
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {products?.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <Card
              id={product.id}
                name={product.name}
                description={product.description}
                price={product.price}
                stock={product.stock}
                image_url={product.image_url}
              />
            </Link>
          ))}
        </div>

        {/* Empty state */}
        {products?.length === 0 && (
          <div className="mt-20 text-center text-neutral-500">
            No products found
          </div>
        )}
      </div>
    </main>
  );
}
