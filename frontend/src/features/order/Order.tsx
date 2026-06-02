"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, CheckCircle2, Clock, ShieldAlert } from "lucide-react";
import { useOrders } from "./queries/order.queries";
import Loading from "@/src/shared/ui/Loading";

export default function Orders() {
  const { data, isLoading: isOrdersLoading, error } = useOrders();
  if (isOrdersLoading) {
    return <Loading text="Loading your order details..." fullScreen />;
  }

  if (error) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 text-center p-6">
        <ShieldAlert className="h-12 w-12 text-red-500" />
        <h2 className="text-xl font-bold text-neutral-900">Failed to load orders</h2>
        <p className="text-sm text-neutral-500">Please verify your session status and try again.</p>
        <Link href="/products" className="text-sm font-semibold text-amber-700 underline">
          Return to shop
        </Link>
      </div>
    );
  }

  const [currentOrder, ...historyOrders] = data || [];

  return (
    <main className="min-h-[calc(100vh-80px)] overflow-y-auto bg-[#fcfaf7] pb-24">
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        
        <div className="mb-10">
          <Link
            href="/products"
            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Collection
          </Link>
          <h4 className="font-serif text-3xl font-bold tracking-tight text-neutral-900 lg:text-4xl">
            Your Orders
          </h4>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <section className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-amber-700">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Recent Order
            </div>

            {currentOrder ? (
              <div className="rounded-4xl border border-neutral-200/60 bg-white p-6 shadow-sm">
                <div className="mb-4 text-xs font-semibold text-neutral-400">
                  Order ID: #{currentOrder.order_id}
                </div>
                
                <div className="divide-y divide-neutral-100">
                  {currentOrder.items.map((item: any) => (
                    <div key={item.order_item_id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                      <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-2xl bg-[#f4f1eb]">
                        <Image
                          src={item.image_url} 
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      
                      <div className="flex flex-1 items-center justify-between">
                        <h3 className="text-sm font-semibold text-neutral-900">{item.name}</h3>
                        <p className="text-sm font-bold text-neutral-900">€{parseFloat(item.price).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-neutral-100 pt-4 flex items-center justify-between text-sm font-bold">
                  <span className="text-neutral-400 font-normal">Total Price</span>
                  <span className="text-lg text-amber-700">€{parseFloat(currentOrder.total_amount).toFixed(2)}</span>
                </div>
              </div>
            ) : (
              <div className="rounded-4xl border border-dashed border-neutral-200 bg-white/50 p-8 text-center text-sm text-neutral-400">
                No orders discovered.
              </div>
            )}
          </section>
          <section className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-neutral-400">
              <Clock className="h-4 w-4" />
              History
            </div>

            <div className="space-y-4">
              {historyOrders?.length > 0 ? (
                historyOrders.slice(0, 5).map((pastOrder: any) => (
                  <div 
                    key={pastOrder.order_id} 
                    className="rounded-3xl border border-neutral-200/60 bg-white p-5 shadow-sm"
                  >
                    <div className="text-xs font-semibold text-neutral-400 mb-3">
                      Order ID: #{pastOrder.order_id}
                    </div>

                    <div className="space-y-3">
                      {pastOrder.items.map((item: any) => (
                        <div key={item.order_item_id} className="flex items-center gap-3">
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-[#f4f1eb]">
                            <Image
                              src={item.image_url || "/placeholder-product.jpg"}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex flex-1 items-center justify-between text-xs">
                            <span className="font-medium text-neutral-700 line-clamp-1">{item.name}</span>
                            <span className="font-semibold text-neutral-900">€{parseFloat(item.price).toFixed(2)}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 border-t border-neutral-100 pt-3 flex justify-between text-xs font-bold">
                      <span className="text-neutral-400 font-normal">Total</span>
                      <span className="text-neutral-900">€{parseFloat(pastOrder.total_amount).toFixed(2)}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-neutral-200/40 bg-white p-6 text-center text-xs text-neutral-400">
                  No previous history shopping!.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}