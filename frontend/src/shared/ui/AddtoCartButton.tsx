'use client';

import { MouseEvent } from 'react';
import { useCart } from '../../context/cart-context';
import Button from './Button';
import { showSuccess } from './toast';

type Props = {
  product: {
    id: string | number;
    name: string;
    price: number | string;
    image_url?: string;
    stock?: number;
  };
};

const fallbackImage = 'https://images.unsplash.com/photo-1517705008128-361805f42e86';

export default function AddToCartButton({ product }: Props) {
  const { addToCart } = useCart();
  const isOutOfStock = typeof product.stock === 'number' && product.stock <= 0;

  const handleAdd = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (isOutOfStock) return;

    addToCart({
      id: String(product.id),
      name: product.name,
      price: Number(product.price),
      qty: 1,
      image_url: product.image_url || fallbackImage,
      stock: product.stock,
    });

    showSuccess(`${product.name} added to cart`);
  };

  return (
    <Button size="sm" onClick={handleAdd} disabled={isOutOfStock} className="w-auto">
      {isOutOfStock ? 'Out of stock' : 'Add to cart'}
    </Button>
  );
}
