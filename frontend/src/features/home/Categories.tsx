"use client";

import { Coffee, CreditCard, Lamp, Scissors, Sofa } from "lucide-react";
import { useRouter } from "next/navigation";

// this is a static component, so we can hardcode the categories here for simplicity.
const CATEGORIES = [
  { icon: Coffee, title: "Kitchen" },
  { icon: Lamp, title: "Lighting" },
  { icon: Scissors, title: "Textiles" },
  { icon: Sofa, title: "Furniture" },
  { icon: CreditCard, title: "Accessories" },
];

export default function Categories() {
  const router = useRouter();

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-14 text-center">
        <h2 className="font-serif text-4xl font-bold text-neutral-900">Browse by Category</h2>
        <p className="mt-4 text-neutral-500">Everything for the considered home</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {CATEGORIES.map(({ icon: Icon, title }) => (
          <button
            key={title}
            onClick={() => router.push(`/products?category=${title}`)}
            className="group cursor-pointer rounded-3xl border border-neutral-100 bg-white p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-neutral-200 hover:shadow-xl"
          >
            <Icon className="mx-auto h-10 w-10 text-neutral-700 transition-transform group-hover:scale-110" />
            <h3 className="mt-5 text-sm font-semibold tracking-wide text-neutral-900">{title}</h3>
          </button>
        ))}
      </div>
    </section>
  );
}