"use client";

import Image from "next/image";
import type { Product } from "../../@types/product";

export default function Card({
  name,
  description,
  price,
  stock,
  image_url,
  compact = false,
}: Product) {
  return (
    <div
      className={`group overflow-hidden rounded-[28px] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl ${
        compact ? "max-w-sm" : ""
      }`}
    >
      <div className="relative">
        <Image
          src={image_url}
          alt={name}
          width={500}
          height={600}
          className="h-80 w-full object-cover transition group-hover:scale-105"
        />

        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
            Stock: {stock}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-neutral-900">{name}</h3>

        <p className="mt-2 line-clamp-2 text-sm text-neutral-500">
          {description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-lg font-bold text-neutral-900">€{price}</div>

          <button className="rounded-xl bg-neutral-900 px-5 py-2.5 text-sm text-white hover:bg-neutral-800">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}