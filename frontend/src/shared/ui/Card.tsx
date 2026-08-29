'use client';

import Image from 'next/image';
import type { Product } from '../../@types/product';
import AddToCartButton from './AddtoCartButton';

const fallbackImage = 'https://images.unsplash.com/photo-1517705008128-361805f42e86';

export default function Card({
  id,
  name,
  description,
  price,
  stock,
  image_url = fallbackImage,
  compact = false,
  showAddToCart = true,
}: Product & { compact?: boolean; showAddToCart?: boolean }) {
  return (
    <div
      className={`group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl ${
        compact ? 'max-w-sm' : ''
      }`}
    >
      <div className="relative">
        <Image
          src={image_url || fallbackImage}
          alt={name}
          width={500}
          height={600}
          className="h-80 w-full object-cover transition group-hover:scale-105"
        />

        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
            {stock > 0 ? `Stock: ${stock}` : 'Out of stock'}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-neutral-900">{name}</h3>

        <p className="mt-2 line-clamp-2 text-sm text-neutral-500">
          {description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="text-lg font-bold text-neutral-900">€{Number(price).toFixed(2)}</div>
          {showAddToCart && (
            <AddToCartButton product={{ name, price, id, image_url, stock }} />
          )}
        </div>
      </div>
    </div>
  );
}
