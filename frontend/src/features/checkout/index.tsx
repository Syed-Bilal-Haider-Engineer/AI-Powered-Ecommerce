"use client";

import { useState } from "react";
import Cards from "react-credit-cards";
import "react-credit-cards/es/styles-compiled.css";
import Input from "@/src/shared/ui/Input";

type FocusType = "name" | "number" | "expiry" | "cvc";

type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
};

export default function CheckoutPage({
  cart,
  onPlaceOrder,
}: {
  cart: CartItem[];
  onPlaceOrder: () => void;
}) {
  const [focus, setFocus] = useState<FocusType | undefined>(undefined);

  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvc: "",
  });

  const total = cart?.reduce((s, i) => s + i.price * i.qty, 0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setCard((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setFocus(e.target.name as FocusType);
  };

  return (
    <div className="min-h-screen bg-neutral-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold text-neutral-900 mb-10">
          Checkout
        </h1>
        <div className="grid lg:grid-cols-2 gap-2 items-start">
            <Cards
              number={card.number}
              name={card.name}
              expiry={card.expiry}
              cvc={card.cvc}
              focused={focus}
            />

          {/* RIGHT - FORM */}
          <div className="bg-white rounded-3xl border p-8 shadow-sm space-y-2">

            <Input
              label="Card Number"
              name="number"
              value={card.number}
              onChange={handleChange}
              onFocus={handleFocus}
              placeholder="1234 5678 9012 3456"
            />

            <Input
              label="Cardholder Name"
              name="name"
              value={card.name}
              onChange={handleChange}
              onFocus={handleFocus}
              placeholder="John Doe"
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Expiry (MM/YY)"
                name="expiry"
                value={card.expiry}
                onChange={handleChange}
                onFocus={handleFocus}
                placeholder="12/28"
              />

              <Input
                label="CVC"
                name="cvc"
                value={card.cvc}
                onChange={handleChange}
                onFocus={handleFocus}
                placeholder="123"
              />
            </div>
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>€{total}</span>
              </div>

              <button
                onClick={onPlaceOrder}
                className="w-full bg-black text-white py-4 rounded-2xl font-semibold hover:opacity-90 transition"
              >
                Pay €{total}
              </button>

              <p className="text-xs text-neutral-500 text-center">
                Secure payment powered by SSL encryption
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}