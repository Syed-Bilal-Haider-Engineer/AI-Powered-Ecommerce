"use client";

import Image from "next/image";

type ProductCardProps = {
  compact?: boolean;
};

export default function Card({ compact = false }: ProductCardProps) {
  return (
    <div className="group overflow-hidden rounded-[28px] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl">
      <Image
        src="https://images.unsplash.com/photo-1517705008128-361805f42e86"
        alt="Product"
        width={500}
        height={600}
        className="h-80 w-full object-cover transition group-hover:scale-105"
      />

      <div className="p-6">
        <h3 className="text-xl font-semibold">Nordic Ceramic Vase</h3>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-lg font-bold">€89</div>

          <button className="rounded-xl bg-neutral-900 px-5 py-2.5 text-sm text-white hover:bg-neutral-800">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
