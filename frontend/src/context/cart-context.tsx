"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { CartContextType, CartItem } from "../@types/contextAPI";
const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) setCart(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

 const addToCart = (item: CartItem) => {
  setCart((prev) => {
    const existing = prev.find((i) => i.id === item.id);

    if (existing) {
      return prev.map((i) => {
        if (i.id === item.id) {
          const newQty = i.qty + 1;
          if (i.stock && newQty > i.stock) {
            return i;
          }

          return { ...i, qty: newQty };
        }
        return i;
      });
    }

    return [
      ...prev,
      {
        id: item.id,
        name: item.name,
        price: item.price,
        image_url: item.image_url,
        stock: item.stock, // ✅ STORE STOCK
        qty: 1,
      },
    ];
  });
};

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

 const updateQty = (id: string, qty: number) => {
  setCart((prev) =>
    prev.map((item) => {
      if (item.id !== id) return item;
      const safeQty = Math.max(1, qty);
      if (item.stock && safeQty > item.stock) {
        return item;
      }

      return { ...item, qty: safeQty };
    })
  );
};

  const clearCart = () => setCart([]);

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, updateQty, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}