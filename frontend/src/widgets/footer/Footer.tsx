"use client";

import Link from "next/link";
import { Headphones, ShieldCheck, Truck } from "lucide-react";

const FOOTER_SECTIONS = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/products" },
      { label: "New Arrivals", href: "/products" },
      { label: "Bestsellers", href: "/products" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/" },
      { label: "Our Values", href: "/#values" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", href: "mailto:support@webshop.example" },
      { label: "FAQ", href: "/products" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400  bottom-0 w-full">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="max-w-xs space-y-4">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-white">
              WebShop<span className="text-amber-600">.</span>
            </h2>
            <p className="text-sm leading-7">
              Curated objects for considered living. Quality over quantity, always.
            </p>
          </div>

          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-6 pt-8 text-sm sm:flex-row">
          <p>© 2026 WebShop. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-2 transition hover:text-white">
              <ShieldCheck size={16} className="text-amber-500" />
              <span>Secure checkout</span>
            </div>
            <div className="flex items-center gap-2 transition hover:text-white">
              <Truck size={16} className="text-amber-500" />
              <span>Free shipping over €75</span>
            </div>
            <div className="flex items-center gap-2 transition hover:text-white">
              <Headphones size={16} className="text-amber-500" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}