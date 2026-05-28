"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Minus, Plus } from "lucide-react";
import { useState } from "react";

const images = [
  "https://images.unsplash.com/photo-1517705008128-361805f42e86",
  "https://images.unsplash.com/photo-1517705008128-361805f42e86",
  "https://images.unsplash.com/photo-1517705008128-361805f42e86",
  "https://images.unsplash.com/photo-1517705008128-361805f42e86",
];

export default function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [quantity, setQuantity] = useState(1);

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  return (
    <main className="bg-[#fcfaf7]">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
        <Link
          href="/products"
          className="
            mb-10
            inline-flex
            items-center
            gap-2
            text-sm
            font-medium
            text-neutral-500
            transition-colors
            hover:text-neutral-900
          "
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Collection
        </Link>

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Product Gallery */}
          <div>
            <div className="relative overflow-hidden rounded-[32px] bg-[#f7f4ef]">
              <Image
                src={selectedImage}
                alt="Nordic Ceramic Vase"
                width={900}
                height={1100}
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="
                  h-[500px]
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  hover:scale-[1.02]
                  sm:h-[650px]
                "
              />

              <div className="absolute left-6 top-6">
                <span className="rounded-full bg-neutral-900 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-lg">
                  Bestseller
                </span>
              </div>
            </div>

            {/* Gallery */}
            <div className="mt-5 grid grid-cols-4 gap-4">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  className={`
                    overflow-hidden
                    rounded-2xl
                    border
                    transition-all
                    duration-300
                    ${
                      selectedImage === image
                        ? "border-neutral-900 ring-2 ring-neutral-900"
                        : "border-neutral-200 hover:border-neutral-400"
                    }
                  `}
                >
                  <Image
                    src={image}
                    alt={`Gallery image ${index + 1}`}
                    width={300}
                    height={300}
                    className="h-24 w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="max-w-xl self-center">
            <div className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
              Handmade Collection
            </div>

            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-5xl">
              Nordic Ceramic Vase
            </h1>
            <div className="mt-8 flex items-end gap-4">
              <span className="text-4xl font-bold text-neutral-900 sm:text-5xl">
                €89
              </span>

              <span className="pb-1 text-lg text-neutral-400 line-through">
                €120
              </span>
            </div>

            <p className="mt-8 text-base leading-8 text-neutral-600">
              Thoughtfully crafted with premium ceramic materials,
              this timeless Nordic vase blends modern minimalism
              with artisanal elegance — designed to elevate every space.
            </p>
            <div className="mt-8 inline-flex items-center rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
              ✓ In Stock — Only 7 left
            </div>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <div className="flex h-14 items-center rounded-2xl border border-neutral-200 bg-white shadow-sm">
                <button
                  onClick={decreaseQuantity}
                  aria-label="Decrease quantity"
                  className="
                    flex
                    h-full
                    w-14
                    items-center
                    justify-center
                    text-neutral-500
                    transition-colors
                    hover:bg-neutral-100
                  "
                >
                  <Minus className="h-4 w-4" />
                </button>

                <span className="flex w-14 items-center justify-center text-base font-semibold text-neutral-900">
                  {quantity}
                </span>

                <button
                  onClick={increaseQuantity}
                  aria-label="Increase quantity"
                  className="
                    flex
                    h-full
                    w-14
                    items-center
                    justify-center
                    text-neutral-500
                    transition-colors
                    hover:bg-neutral-100
                  "
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                className="
                  flex-1
                  rounded-2xl
                  bg-neutral-900
                  px-8
                  py-4
                  text-sm
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:bg-neutral-800
                  hover:shadow-lg
                  focus:outline-none
                  focus:ring-2
                  focus:ring-neutral-900
                "
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
