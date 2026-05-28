'use client';

import { Search, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from "next/navigation";
export default function Product() {
  const router = useRouter()
   const handleRelocate = useRouter();
   const handleClick = (slug:any) => {
    router.push(`/products?category=${slug}`);
  };


  return (
    <main className="bg-[#fcfaf7]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          
          <div>
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
              Curated Collection
            </div>

            <h1 className="font-serif text-5xl font-bold tracking-tight text-neutral-900">
              The Collection
            </h1>

            <p className="mt-4 text-lg text-neutral-500">
              48 timeless pieces for modern living
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-600 shadow-sm">
            Showing 48 products
          </div>
        </div>
        <div className="mb-10 rounded-[28px] border border-neutral-200 bg-white p-5 shadow-sm">   
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Search products..."
                className="h-14 w-full rounded-2xl border border-neutral-200 bg-neutral-50 pl-12 pr-4 text-sm text-neutral-900 outline-none transition-all placeholder:text-neutral-400 focus:border-neutral-900 focus:bg-white"
              />
            </div>
            <div className="flex items-center gap-3">
              <button className="flex h-14 items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-5 text-sm font-medium text-neutral-700 transition-all hover:bg-neutral-50">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
              <select className="h-14 rounded-2xl border border-neutral-200 bg-white px-5 text-sm font-medium text-neutral-700 outline-none transition-all hover:bg-neutral-50">
                <option>Sort: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Top Rated</option>
                <option>Newest</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <Link href={`/products/${item}`}>
               <div
              key={item}
              className="group overflow-hidden rounded-[28px] border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              
              {/* Product Image */}
              <div className="relative overflow-hidden bg-[#f8f6f2]">
                <img
                  src="https://images.unsplash.com/photo-1517705008128-361805f42e86"
                  alt="Product"
                  className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Badge */}
                <div className="absolute left-4 top-4">
                  <span className="rounded-full bg-neutral-900 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-md">
                    Bestseller
                  </span>
                </div>

                {/* Quick Action */}
                <div className="absolute inset-x-0 bottom-4 flex justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <button className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-neutral-900 shadow-xl transition-all hover:bg-neutral-900 hover:text-white">
                    Quick View
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                
                {/* Category */}
                <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700">
                  Handmade Collection
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold leading-snug text-neutral-900">
                  Nordic Ceramic Vase
                </h3>

                {/* Rating */}
                <div className="mt-3 flex items-center gap-2">
                  <div className="text-amber-500">
                    ★ ★ ★ ★ ★
                  </div>

                  <span className="text-sm text-neutral-400">
                    (128)
                  </span>
                </div>

                {/* Footer */}
                <div className="mt-5 flex items-center justify-between">
                  
                  <div>
                    <div className="text-xl font-bold text-neutral-900">
                      €89
                    </div>
                  </div>

                  <button className="rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-neutral-800">
                    Add
                  </button>
                </div>
              </div>
            </div>
            </Link>
          
          ))}
        </div>
      </div>
    </main>
  );
}