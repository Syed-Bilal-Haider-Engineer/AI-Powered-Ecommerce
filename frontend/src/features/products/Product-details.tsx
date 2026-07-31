"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Minus, Plus } from "lucide-react";
import { useCart } from "../../context/cart-context";
import AddToCartButton from "../../shared/ui/AddtoCartButton";
import { useProduct } from "./queries/product.queries";
import Loading from "@/src/shared/ui/Loading";

type ProductDetailPageProps = {
  productId: number;
};

export default function ProductDetailPage({
  productId,
}: ProductDetailPageProps) {
  const product_Id = productId?.toString();
  const { data: product, isLoading, isError } = useProduct(productId);
  const { cart, addToCart, updateQty } = useCart();

  const cartItem = cart?.find((item) => item.id === product_Id);
  const quantity = cartItem?.qty ?? 0;

  if (isLoading) return <Loading />;

  if (isError || !product) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#fcfaf7]">
        <p className="text-sm font-semibold text-red-500">
          Product not found
        </p>
      </div>
    );
  }

  const decreaseQuantity = () => {
    if (!cartItem) return;

    const currentQty = cartItem.qty;

    if (currentQty <= 1) {
      updateQty(product_Id, 1);
      return;
    }

    updateQty(product_Id, currentQty - 1);
  };

  const increaseQuantity = () => {
    if (!product) return;

    const currentQty = cartItem?.qty ?? 0;

    if (product.stock && currentQty >= product.stock) return;

    if (!cartItem) {
      addToCart({
        id: product.id.toString(),
        name: product.name,
        price: Number(product.price),
        qty: 1,
        image_url:
          product.image_url ||
          "https://images.unsplash.com/photo-1517705008128-361805f42e86",
        stock: product.stock,
      });
      return;
    }

    updateQty(product_Id, currentQty + 1);
  };

  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 lg:px-8">

        {/* Back Button */}
        <Link
          href="/products"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Collection
        </Link>

        {/* GRID */}
        <div className="grid flex-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">

          {/* IMAGE */}
          <div className="relative w-full overflow-hidden rounded-3xl bg-[#f4f1eb] aspect-square sm:aspect-[4/3] lg:aspect-[4/4]">
            <Image
              src={
                product?.image_url ||
                "https://images.unsplash.com/photo-1517705008128-361805f42e86"
              }
              alt={product?.name || "Product image"}
              fill
              priority
              className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          {/* DETAILS */}
          <div className="flex max-w-xl flex-col justify-center">
            <div className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-amber-700">
              Product
            </div>

            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-neutral-900 lg:text-5xl">
              {product.name}
            </h1>

            <div className="mt-6 flex items-end gap-4">
              <span className="text-5xl font-bold text-neutral-900">
                €{Number(product.price).toFixed(2)}
              </span>
            </div>

            <p className="mt-6 max-w-lg text-[15px] leading-8 text-neutral-600">
              {product.description}
            </p>

            {/* STOCK */}
            {typeof product.stock === "number" && (
              <div className="mt-6 inline-flex w-fit items-center rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                {product.stock > 0
                  ? `✓ In Stock — Only ${product.stock} left`
                  : "Out of Stock"}
              </div>
            )}

            {/* ACTIONS */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">

              {product.stock > 0 ? (
                <>
                  {/* COUNTER */}
                  <div className="flex h-14 items-center rounded-2xl border border-neutral-200 bg-white px-1 shadow-sm">
                    <button
                      onClick={decreaseQuantity}
                      disabled={!cartItem || quantity <= 1}
                      className="flex h-12 w-12 items-center justify-center rounded-xl text-neutral-500 transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" />
                    </button>

                    <span className="flex w-12 items-center justify-center text-base font-semibold text-neutral-900">
                      {quantity}
                    </span>

                    <button
                      onClick={increaseQuantity}
                      disabled={
                        !product ||
                        (product.stock ? quantity >= product.stock : false)
                      }
                      className="flex h-12 w-12 items-center justify-center rounded-xl text-neutral-500 transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  {/* ADD TO CART */}
                  <AddToCartButton
                    product={{
                      id: String(product.id),
                      name: product.name,
                      price: Number(product.price),
                      stock: product.stock,
                      image_url:
                        product.image_url ||
                        "https://images.unsplash.com/photo-1517705008128-361805f42e86",
                    }}
                  />
                </>
              ) : (
                <div className="h-14 flex items-center justify-center text-red-500 font-semibold">
                  Out of Stock
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}