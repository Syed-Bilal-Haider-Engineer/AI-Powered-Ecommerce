'use client'
import React from "react";
import Model from './../../shared/ui/Model';
import Image from "next/image";
import Link from "next/link";
import {
  Minus,
  Plus,
  Trash2,
  X,
} from "lucide-react";

interface CartProps {
  open: boolean;
  onClose: () => void;
}
function Cart({ open, onClose }: CartProps) {
  return (
    <Model open={open} onClose={onClose}>
      <div className="absolute right-0 top-0 flex h-screen w-full max-w-md flex-col overflow-hidden bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-bold text-neutral-900">
              Your Cart
            </h2>

            <p className="mt-1 text-sm text-neutral-500">3 items</p>
          </div>

          <button
            onClick={() => onClose()}
            className="rounded-xl p-2 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="space-y-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex gap-4 border-b border-neutral-100 pb-6"
              >
                <div className="relative h-24 w-24 overflow-hidden rounded-2xl bg-neutral-100">
                  <Image
                    src="https://images.unsplash.com/photo-1517705008128-361805f42e86"
                    alt="Product"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold text-neutral-900">
                          Nordic Ceramic Vase
                        </h3>

                        <p className="mt-1 text-sm text-neutral-500">
                          Handmade Collection
                        </p>
                      </div>

                      <button className="text-neutral-400 transition-colors hover:text-red-500">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center rounded-xl border border-neutral-200 bg-white">
                      <button className="flex h-9 w-9 items-center justify-center text-neutral-600 transition-colors hover:bg-neutral-100">
                        <Minus className="h-4 w-4" />
                      </button>

                      <span className="min-w-[36px] text-center text-sm font-semibold text-neutral-900">
                        1
                      </span>

                      <button className="flex h-9 w-9 items-center justify-center text-neutral-600 transition-colors hover:bg-neutral-100">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-neutral-900">
                        €89
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-neutral-200 bg-white px-6 py-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-500">Subtotal</span>

              <span className="font-medium text-neutral-900">€267</span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-500">Shipping</span>

              <span className="font-medium text-emerald-600">Free</span>
            </div>

            <div className="flex items-center justify-between border-t border-neutral-200 pt-4">
              <span className="text-base font-semibold text-neutral-900">
                Total
              </span>

              <span className="text-2xl font-bold text-neutral-900">€267</span>
            </div>
          </div>
          <Link href="/checkout" className="mt-6 flex w-full items-center justify-center rounded-2xl bg-neutral-900 px-6 py-4 text-sm font-semibold text-white transition-all hover:bg-neutral-800">
            Proceed to Checkout
          </Link>

        </div>
      </div>
    </Model>
  );
}

export default Cart;
