"use client";

import { Coffee, CreditCard, Lamp, Scissors, Sofa } from "lucide-react";
import { useRouter } from "next/navigation";

function Categories() {
  const router = useRouter();

  const handleClick = (slug: string) => {
    router.push(`/products?category=${encodeURIComponent(slug)}`);
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="mb-14 text-center">
        <h2 className="font-serif text-4xl font-bold">
          Browse by Category
        </h2>
        <p className="mt-4 text-neutral-500">
          Everything for the considered home
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { icon: Coffee, title: "Kitchen" },
          { icon: Lamp, title: "Lighting" },
          { icon: Scissors, title: "Textiles" },
          { icon: Sofa, title: "Furniture" },
          { icon: CreditCard, title: "Accessories" },
        ].map(({ icon: Icon, title }) => (
          <button
            key={title}
            onClick={() => handleClick(title)}
            className="group cursor-pointer rounded-3xl border bg-white p-8 text-center transition hover:-translate-y-1 hover:shadow-xl"
          >
            <Icon className="mx-auto h-10 w-10 text-neutral-700 transition group-hover:scale-110" />
            <h3 className="mt-5 text-sm font-semibold tracking-wide">
              {title}
            </h3>
          </button>
        ))}
      </div>
    </section>
  );
}

export default Categories;