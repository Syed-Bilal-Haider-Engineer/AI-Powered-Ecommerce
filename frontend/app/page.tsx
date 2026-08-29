"use client";
import HeroSection from "@/src/features/home/HeroSection";
import Categories from "@/src/features/home/Categories";
import OurValues from "@/src/shared/ui/OurValues";
import Link from "next/link";
import Card from "./../src/shared/ui/Card";
import { useProducts } from "@/src/features/products/queries/product.queries";
import Loading from "@/src/shared/ui/Loading";
import ApiErrorState from "@/src/shared/ui/ApiErrorState";
import { ShoppingBag } from "lucide-react";
import { getErrorMessage } from "@/src/shared/lib/api/client";

export default function HomePage() {
  const { data: products, isLoading, isError, error, refetch, isFetching } = useProducts();

  return (
    <main className="bg-[#fcfaf7] text-neutral-900">
      <HeroSection />
      <Categories />
      <section className="bg-[#f8f6f2] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold">
                Featured Pieces
              </h2>
              <p className="text-neutral-500">
                Timeless designs curated for modern living
              </p>
            </div>
            <Link
              href="/products"
              className="rounded-xl border border-neutral-900 px-6 py-3 text-sm 
              font-semibold transition-all hover:bg-neutral-900 hover:text-white active:scale-[0.98]"
            >
              View All
            </Link>
          </div>

          {isLoading ? (
            <Loading text="Loading featured products..." />
          ) : isError ? (
            <ApiErrorState
              title="Could not load featured products"
              message={getErrorMessage(error, 'Unable to reach the product API.')}
              onRetry={() => void refetch()}
              isRetrying={isFetching}
            />
          ) : (
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {products && products.length > 0 ? (
                products.slice(0, 3).map((product) => (
                  <Link key={product.id} href={`/products/${product.id}`} className="block">
                    <Card
                      id={product.id}
                      name={product.name}
                      description={product.description}
                      price={product.price}
                      stock={product.stock}
                      image_url={product.image_url}
                      showAddToCart={false}
                    />
                  </Link>
                ))
              ) : (
                <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-4 rounded-full bg-gray-100 p-4">
                    <ShoppingBag />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    Products Coming Soon
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-gray-500">
                    We&apos;re preparing amazing products for you. Please check back later.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <OurValues />
    </main>
  );
}
