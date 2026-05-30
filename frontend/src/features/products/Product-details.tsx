"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useProduct } from "./queries/product.queries";

type ProductDetailPageProps = {
  productId: string;
};

export default function ProductDetailPage({
  productId,
}: ProductDetailPageProps) {
  const { data: product, isLoading, isError } = useProduct(productId);

  const [quantity, setQuantity] = useState(1);

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const increaseQuantity = () => {
    setQuantity((prev) => {
      if (typeof product?.stock === "number") {
        return Math.min(prev + 1, product.stock);
      }

      return prev + 1;
    });
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#fcfaf7]">
        <p className="text-sm font-medium text-neutral-500">
          Loading product...
        </p>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#fcfaf7]">
        <p className="text-sm font-semibold text-red-500">
          Product not found
        </p>
      </div>
    );
  }

  return (
    <main className="h-[calc(100vh-80px)] overflow-hidden bg-[#fcfaf7]">
      <div className="mx-auto flex h-full max-w-7xl flex-col px-6 py-6 lg:px-8">
        {/* Back */}
        <Link
          href="/products"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Collection
        </Link>

        {/* Main Layout */}
        <div className="grid flex-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Image */}
          <div className="relative h-full overflow-hidden rounded-[32px] bg-[#f4f1eb]">
            <Image
              src={product.image_url}
              alt={product.name || "Product image"}
              fill
              priority
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          {/* Right Content */}
          <div className="flex max-w-xl flex-col justify-center">
            {/* Category */}
            <div className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-amber-700">
              {  "Product"}
            </div>

            {/* Title */}
            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-neutral-900 lg:text-5xl">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mt-6 flex items-end gap-4">
              <span className="text-5xl font-bold text-neutral-900">
                €{product.price}
              </span>
            </div>
            <p className="mt-6 max-w-lg text-[15px] leading-8 text-neutral-600">
              {product.description}
            </p>

            {/* Stock */}
            {typeof product.stock === "number" && (
              <div className="mt-6 inline-flex w-fit items-center rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                {product.stock > 0
                  ? `✓ In Stock — Only ${product.stock} left`
                  : "Out of Stock"}
              </div>
            )}

            {/* Actions */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              {/* Quantity */}
              <div className="flex h-14 items-center rounded-2xl border border-neutral-200 bg-white px-1 shadow-sm">
                <button
                  onClick={decreaseQuantity}
                  aria-label="Decrease quantity"
                  className="flex h-12 w-12 items-center justify-center rounded-xl text-neutral-500 transition hover:bg-neutral-100"
                >
                  <Minus className="h-4 w-4" />
                </button>

                <span className="flex w-12 items-center justify-center text-base font-semibold text-neutral-900">
                  {quantity}
                </span>

                <button
                  onClick={increaseQuantity}
                  aria-label="Increase quantity"
                  disabled={product.stock === 0}
                  className="flex h-12 w-12 items-center justify-center rounded-xl text-neutral-500 transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Button */}
              <button
                disabled={product.stock === 0}
                className="h-14 flex-1 rounded-2xl bg-neutral-900 px-8 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
              >
                {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}