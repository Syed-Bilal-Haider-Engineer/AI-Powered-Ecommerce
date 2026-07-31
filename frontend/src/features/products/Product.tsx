'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { VirtuosoGrid } from 'react-virtuoso';
import Card from '../../shared/ui/Card';
import SearchBar from '../../shared/ui/SearchBar';
import Loading from '@/src/shared/ui/Loading';
import { useLiveProductsSearch } from '@/src/hooks/useLiveSearch';

export default function ProductPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const {
    data: products = [],
    isLoading,
    isSearching,
    isSearchMode,
  } = useLiveProductsSearch(search);

  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
              Curated Collection
            </div>
            <h1 className="font-serif text-5xl font-bold tracking-tight text-neutral-900">
              The Collection
            </h1>
            <p className="mt-4 text-lg text-neutral-500">
              {isSearchMode
                ? `${products.length} result${products.length === 1 ? '' : 's'} found`
                : `${products.length} timeless pieces for modern living`}
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-600 shadow-sm">
            {isSearching ? 'Searching...' : `Showing ${products.length} products`}
          </div>
        </div>

        <div className="mb-10">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search products..."
            isDebouncing={isSearching}
            className="rounded-[28px] p-5"
          />
        </div>

        {isLoading ? (
          <Loading text="Loading products..." />
        ) : products.length > 0 ? (
          <VirtuosoGrid
            useWindowScroll
            data={products}
            listClassName="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 w-full"
            itemClassName="cursor-pointer transition transform hover:-translate-y-1 duration-200"
            itemContent={(_index, product: any) => (
              <div onClick={() => router.push(`/products/${product.id}`)}>
                <Card
                  id={String(product.id)}
                  name={product.name}
                  description={product.description}
                  price={Number(product.price)}
                  stock={Number(product.stock)}
                  image_url={product.image_url}
                />
              </div>
            )}
          />
        ) : (
          <div className="mt-20 rounded-3xl border border-dashed border-neutral-200 bg-white p-10 text-center text-neutral-500">
            <h2 className="text-lg font-semibold text-neutral-900">
              {isSearchMode ? 'No products match your search' : 'No products available yet'}
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              {isSearchMode
                ? 'Try another keyword or clear the search to return to the full collection.'
                : 'Please check back later.'}
            </p>
            {isSearchMode && (
              <button
                onClick={() => setSearch('')}
                className="mt-5 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-black"
              >
                Show all products
              </button>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
