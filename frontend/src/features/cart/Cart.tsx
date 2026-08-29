'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, X, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/cart-context';
import { useAuthState } from '@/src/hooks/useAuthState';
import Modal from '@/src/shared/ui/Modal';

type CartProps = {
  open: boolean;
  onClose: () => void;
};

export default function Cart({ open, onClose }: CartProps) {
  const { cart, removeFromCart, updateQty, totalPrice, clearCart } = useCart();
  const { status } = useAuthState();
  const isAuthenticated = status === 'authenticated';
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <Modal open={open} onClose={onClose} variant="drawer">
      <div className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-bold text-neutral-900">
              Your Cart
            </h2>
            <p className="mt-0.5 text-sm text-neutral-500">
              {itemCount} item{itemCount === 1 ? '' : 's'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-900"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 pt-16 text-neutral-400">
              <ShoppingCart size={48} strokeWidth={1} />
              <p className="text-sm">Your cart is empty</p>
              <Link
                href="/products"
                onClick={onClose}
                className="rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-black"
              >
                Continue shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-neutral-100 pb-6"
                >
                  <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl bg-neutral-100">
                    <Image
                      src={item.image_url}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-neutral-900">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-neutral-300 transition hover:text-red-500"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center rounded-xl border border-neutral-200">
                        <button
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          disabled={item.qty <= 1}
                          className="flex h-9 w-9 items-center justify-center text-neutral-500 transition hover:bg-neutral-50 disabled:opacity-40"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          disabled={item.stock ? item.qty >= item.stock : false}
                          className="flex h-9 w-9 items-center justify-center text-neutral-500 transition hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-bold text-neutral-900">
                        €{(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="text-xs text-red-400 transition hover:text-red-600"
              >
                Clear all items
              </button>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-neutral-100 bg-white px-6 py-6">
            <div className="flex items-center justify-between">
              <span className="text-base font-semibold text-neutral-700">
                Total
              </span>
              <span className="text-2xl font-bold text-neutral-900">
                €{totalPrice.toFixed(2)}
              </span>
            </div>

            {isAuthenticated ? (
              <Link
                href="/checkout"
                onClick={onClose}
                className="mt-5 flex w-full items-center justify-center rounded-2xl bg-neutral-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-black"
              >
                Proceed to Checkout
              </Link>
            ) : (
              <Link
                href="/login?redirect=/checkout"
                onClick={onClose}
                className="mt-5 flex w-full items-center justify-center rounded-2xl bg-neutral-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-black"
              >
                Sign in to checkout
              </Link>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
