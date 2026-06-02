"use client";

import { CartItem } from "@/src/@types/contextAPI";

type Props = {
  cart: CartItem[];
};

export default function OrderSummary({ cart }: Props) {
  const subtotal = cart?.reduce((sum, item) => sum + item.price * item.qty, 0);

  const shipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + shipping;

  return (
    <div className="bg-white rounded-3xl border p-8 shadow-sm space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-neutral-900">
          Order Summary
        </h2>
        <p className="text-sm text-neutral-500">
          {cart.length} item(s) in your cart
        </p>
      </div>

      {/* Items */}
      <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
        {cart?.map((item) => (
          <div
            key={item?.id}
            className="flex justify-between items-start gap-4 border-b pb-3"
          >
            <div>
              <p className="font-medium text-neutral-900">{item.name}</p>
              <p className="text-xs text-neutral-500">
                Qty: {item?.qty}
              </p>
            </div>

            <p className="font-semibold text-neutral-900">
              €{item?.price * item?.qty}
            </p>
          </div>
        ))}
      </div>

      {/* Pricing */}
      <div className="space-y-2 border-t pt-4">
        <div className="flex justify-between text-sm text-neutral-600">
          <span>Subtotal</span>
          <span>€{subtotal?.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-sm text-neutral-600">
          <span>Shipping</span>
          <span className="text-emerald-600 font-medium">Free</span>
        </div>

        <div className="flex justify-between text-lg font-bold text-neutral-900 pt-2 border-t">
          <span>Total</span>
          <span>€{total?.toFixed(2)}</span>
        </div>
      </div>

      {/* Trust badge */}
      <div className="text-xs text-center text-neutral-500">
        🔒 Secure checkout powered by SSL encryption
      </div>
    </div>
  );
}