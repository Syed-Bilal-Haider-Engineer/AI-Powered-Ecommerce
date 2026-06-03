"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { VirtuosoGrid } from "react-virtuoso"; 
import Card from "../../shared/ui/Card";
import SearchBar from "../../shared/ui/SearchBar";
import { useLiveProductsSearch } from "@/src/hooks/useLiveSearch";

export default function ProductPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const { data: products = [], isDebouncing } = useLiveProductsSearch(search);

  return (
    <main className="bg-[#fcfaf7] min-h-screen">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
              Curated Collection
            </div>
            <h1 className="font-serif text-5xl font-bold tracking-tight text-neutral-900">
              The Collection
            </h1>
            <p className="mt-4 text-lg text-neutral-500">
              {products.length} timeless pieces for modern living
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-600 shadow-sm">
            Showing {products.length} products
          </div>
        </div>

        {/* Search Bar Section */}
        { products.length > 0 && <div className="mb-10">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search products..."
            isDebouncing={isDebouncing}
            className="rounded-[28px] p-5"
          />
        </div> }

        {/* Virtuoso Grid List Rendering */}
        {products.length > 0 ? (
          <VirtuosoGrid
            useWindowScroll 
            data={products}
            listClassName="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 w-full"
            itemClassName="cursor-pointer transition transform hover:-translate-y-1 duration-200"
            itemContent={(index, product: any) => (
              <div
                onClick={() => router.push(`/products/${product.id}`)}
              >
                <Card
                  id={product.id}
                  name={product.name}
                  description={product.description}
                  price={product.price}
                  stock={product.stock}
                  image_url={product.image_url}
                />
              </div>
            )}
          />
        ) : (
          <div className="mt-20 text-center text-neutral-500">
            No products found
          </div>
        )}
      </div>
    </main>
  );
}