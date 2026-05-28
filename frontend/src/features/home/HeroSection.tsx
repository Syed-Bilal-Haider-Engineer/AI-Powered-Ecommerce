import Image from "next/image";
import Link from "next/link";

function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-neutral-200 bg-gradient-to-br from-[#fdf8f3] via-[#faf5ef] to-[#f5ede2]">
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center rounded-full bg-amber-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
            New Collection 2026
          </div>

          <h1 className="max-w-2xl font-serif text-5xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-6xl lg:text-7xl">
            Objects made <br />
            to <span className="italic text-amber-700">last.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-600">
            Carefully sourced goods from independent makers.
            No fast fashion, no throwaway culture.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="
                rounded-xl
                bg-neutral-900
                px-8
                py-4
                text-sm
                font-semibold
                text-white
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:bg-neutral-800
                focus:outline-none
                focus:ring-2
                focus:ring-amber-500
              "
            >
              Shop Collection
            </Link>

            <Link
              href="/about"
              className="
                rounded-xl
                border
                border-neutral-300
                bg-white/80
                px-8
                py-4
                text-sm
                font-semibold
                text-neutral-900
                transition-all
                duration-300
                hover:bg-white
                hover:shadow-md
              "
            >
              Our Story
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[32px] border border-white/40 bg-white shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
              alt="Modern interior"
              width={700}
              height={800}
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-[600px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          </div>

          <div className="absolute -bottom-6 -left-6 rounded-2xl border border-neutral-200/60 bg-white/90 p-5 shadow-xl backdrop-blur-md">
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
  );
}

export default HeroSection;

