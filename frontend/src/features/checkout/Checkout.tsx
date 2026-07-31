"use client";

import { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useCart } from "../../context/cart-context";
import OrderSummary from "./OrderSummery";
import { useCreatePaymentIntent } from "./hooks/useCreatePaymentIntent";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { showSuccess } from "@/src/shared/ui/toast";

export default function CheckoutPage() {
  const router = useRouter();
  const stripe = useStripe();
  const elements = useElements();
  const { cart, clearCart } = useCart();

  const { mutateAsync: createPaymentIntent } = useCreatePaymentIntent();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handlePay = async () => {
    if (!stripe || !elements) {
      setError("Stripe is not loaded yet.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const { clientSecret } = await createPaymentIntent(cart);
      const cardElement = elements.getElement(CardElement);
      if (!cardElement) {
        throw new Error("Card element not found");
      }
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
        },
      });

      if (result.error) {
        setError(result.error.message || "Payment failed");
        return;
      }

      if (result.paymentIntent?.status === "succeeded") {
        showSuccess("Payment successful!");
        clearCart();
        setSuccess(true);
        router.push("/order");

      }
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (cart.length <= 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-neutral-50 px-6 text-center">
        <h1 className="text-2xl font-bold text-neutral-900">Your cart is empty</h1>
        <p className="max-w-md text-sm text-neutral-500">
          Add a product to your cart before starting checkout.
        </p>
        <Link
          href="/products"
          className="rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-black"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h4 className="text-4xl font-bold mb-10">Checkout</h4>
        <div className="grid lg:grid-cols-2 gap-10">
          {cart.length > 0 && <OrderSummary cart={cart} />}
          <div className="bg-white border rounded-3xl p-8 shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-3">
                Card Details
              </h2>

              <div className="p-4 border rounded-xl">
                <CardElement
                  options={{
                    style: {
                      base: {
                        fontSize: "16px",
                        color: "#111827",
                        "::placeholder": {
                          color: "#9CA3AF",
                        },
                      },
                      invalid: {
                        color: "#EF4444",
                      },
                    },
                  }}
                />
              </div>
            </div>

            <button
              onClick={handlePay}
              disabled={!stripe || loading}
              className="w-full bg-black text-white py-4 rounded-2xl font-semibold disabled:opacity-50"
            >
              {loading ? "Processing..." : "Pay Now"}
            </button>

            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            {success && (
              <p className="text-green-600 text-sm">
                Payment successful 🎉
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}