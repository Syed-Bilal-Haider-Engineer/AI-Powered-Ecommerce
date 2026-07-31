'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CartContextType, CartItem } from '../@types/contextAPI';

const CartContext = createContext<CartContextType | null>(null);

const normalizeCartItem = (item: CartItem): CartItem => ({
  ...item,
  id: String(item.id),
  price: Number(item.price),
  qty: Math.max(1, Number(item.qty || 1)),
  stock: typeof item.stock === 'number' ? item.stock : undefined,
});

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = window.localStorage.getItem('cart');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setCart(parsed.map(normalizeCartItem));
        }
      }
    } catch {
      window.localStorage.removeItem('cart');
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      window.localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart, mounted]);

  const addToCart = (item: CartItem) => {
    const normalizedItem = normalizeCartItem(item);

    if (normalizedItem.stock !== undefined && normalizedItem.stock <= 0) {
      return;
    }

    setCart((prev) => {
      const existing = prev.find((i) => i.id === normalizedItem.id);

      if (existing) {
        return prev.map((i) => {
          if (i.id !== normalizedItem.id) return i;

          const nextQty = i.qty + normalizedItem.qty;
          const cappedQty = i.stock ? Math.min(nextQty, i.stock) : nextQty;
          return { ...i, qty: cappedQty };
        });
      }

      return [...prev, normalizedItem];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== String(id)));
  };

  const updateQty = (id: string, qty: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== String(id)) return item;

        const safeQty = Math.max(1, Number(qty));
        const cappedQty = item.stock ? Math.min(safeQty, item.stock) : safeQty;
        return { ...item, qty: cappedQty };
      }),
    );
  };

  const clearCart = () => setCart([]);

  const totalPrice = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.price) * item.qty, 0),
    [cart],
  );

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, updateQty, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
