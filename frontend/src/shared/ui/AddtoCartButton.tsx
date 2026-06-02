"use client";

import { useCart } from "../../context/cart-context";
import Button from "./Button";

type Props = {
  product: { id: string; name: string; price: number; image_url: string };
};

export default function AddToCartButton({ product }: Props) {
  const { addToCart } = useCart();

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
      image_url: product.image_url,
    });
  };

  return (
    <Button size="sm" onClick={handleAdd} className="w-auto">
      Add to cart
    </Button>
  );
}
