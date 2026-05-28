import Image from 'next/image';

export default function HomePage() {
  return (
    <main className="bg-[#fcfaf7] text-neutral-900">
      <section className="relative overflow-hidden border-b border-neutral-200 bg-gradient-to-br from-[#fdf8f3] via-[#faf5ef] to-[#f5ede2]">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center rounded-full bg-amber-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              New Collection 2025
            </div>

            <h1 className="font-serif text-5xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-6xl lg:text-7xl">
              Objects made
              <br />
              to{' '}
              <span className="italic text-amber-700">
                last.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-600">
              Carefully sourced goods from independent makers.
              No fast fashion, no throwaway culture.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button className="rounded-xl bg-neutral-900 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-neutral-800">
                Shop Collection
              </button>

              <button className="rounded-xl border border-neutral-300 bg-white px-8 py-4 text-sm font-semibold text-neutral-900 transition-all hover:border-neutral-400 hover:bg-neutral-50">
                Our Story
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-[32px] border border-white/40 bg-white shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
                alt="Modern interior"
                width={700}
                height={800}
                className="h-[600px] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-5 shadow-xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Crafted with care
              </div>

              <div className="mt-2 text-lg font-bold text-neutral-900">
                Sustainable Materials
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mb-14 text-center">
          <h2 className="font-serif text-4xl font-bold text-neutral-900">
            Browse by Category
          </h2>

          <p className="mt-4 text-neutral-500">
            Everything for the considered home
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ['☕', 'Kitchen'],
            ['🪔', 'Lighting'],
            ['🧶', 'Textiles'],
            ['🪑', 'Furniture'],
            ['💳', 'Accessories'],
          ].map(([icon, title]) => (
            <div
              key={title}
              className="group cursor-pointer rounded-3xl border border-neutral-200 bg-white p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="text-5xl transition-transform duration-300 group-hover:scale-110">
                {icon}
              </div>

              <h3 className="mt-5 text-sm font-semibold tracking-wide text-neutral-900">
                {title}
              </h3>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-[#f8f6f2] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-serif text-4xl font-bold text-neutral-900">
                Featured Pieces
              </h2>

              <p className="mt-3 text-neutral-500">
                Timeless designs curated for modern living
              </p>
            </div>

            <button className="rounded-xl border border-neutral-900 px-6 py-3 text-sm font-semibold text-neutral-900 transition-all hover:bg-neutral-900 hover:text-white">
              View All
            </button>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="group overflow-hidden rounded-[28px] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1517705008128-361805f42e86"
                    alt="Product"
                    width={500}
                    height={600}
                    className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-900 shadow">
                    Bestseller
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-2 text-sm text-neutral-500">
                    Handmade Collection
                  </div>

                  <h3 className="text-xl font-semibold text-neutral-900">
                    Nordic Ceramic Vase
                  </h3>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-lg font-bold text-neutral-900">
                      €89
                    </div>

                    <button className="rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-neutral-800">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['📦', 'Free Shipping', 'On all orders over €75'],
            ['🔄', 'Easy Returns', '30-day hassle-free returns'],
            ['🛡️', 'Secure Payments', '256-bit SSL encryption'],
            ['🌿', 'Sustainable', 'Ethically sourced materials'],
          ].map(([icon, title, desc]) => (
            <div
              key={title}
              className="rounded-3xl border border-neutral-200 bg-white p-8 text-center transition-all hover:shadow-lg"
            >
              <div className="text-4xl">{icon}</div>

              <h3 className="mt-5 text-lg font-semibold text-neutral-900">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-neutral-500">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}