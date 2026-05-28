"use client"
import HeroSection from "@/src/features/home/HeroSection";
import Categories from "@/src/features/home/Categories";
import ProductCard from "@/src/shared/ui/Card";
import OurValues from "@/src/shared/ui/OurValues";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="bg-[#fcfaf7] text-neutral-900">

      <HeroSection />
      <Categories />

      {/* Featured Section */}
      <section className="bg-[#f8f6f2] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Header */}
          <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">

            <div className="space-y-3">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold">
                Featured Pieces
              </h2>
              <p className="text-neutral-500">
                Timeless designs curated for modern living
              </p>
            </div>

            <Link
              href="/products"
              className="rounded-xl border border-neutral-900 px-6 py-3 text-sm font-semibold transition-all hover:bg-neutral-900 hover:text-white active:scale-[0.98]"
            >
              View All
            </Link>

          </div>

          {/* Grid */}
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <ProductCard key={item} />
            ))}
          </div>

        </div>
      </section>

      <OurValues />

    </main>
  );
}