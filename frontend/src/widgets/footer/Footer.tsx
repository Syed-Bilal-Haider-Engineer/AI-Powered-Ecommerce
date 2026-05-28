"use client";

import Link from "next/link";
import { Headphones, ShieldCheck, Truck } from "lucide-react";

function Footer() {
  const footerSections = [
    {
      title: "Shop",
      links: ["All Products", "New Arrivals", "Bestsellers", "Sale"],
    },
    {
      title: "Company",
      links: ["About Us", "Careers", "Press"],
    },
    {
      title: "Support",
      links: ["Contact", "Shipping & Returns", "FAQ"],
    },
  ];

  return (
    <footer className="bg-neutral-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="max-w-xs space-y-4">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-white">
              WebShop<span className="text-amber-600">.</span>
            </h2>

            <p className="text-sm leading-7 text-gray-400">
              Curated objects for considered living. Quality over quantity, always.
            </p>
          </div>
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                {section.title}
              </h3>

              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-gray-400 transition hover:translate-x-0.5 hover:text-white"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center justify-between gap-6 pt-8 text-sm text-gray-500 sm:flex-row">
          <p>© 2026 WebShop. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-5 text-center">

            <div className="flex items-center gap-2 transition hover:text-white">
              <ShieldCheck size={16} className="text-amber-500" />
              <span>Secure checkout</span>
            </div>

            <span className="hidden sm:block">•</span>

            <div className="flex items-center gap-2 transition hover:text-white">
              <Truck size={16} className="text-amber-500" />
              <span>Free shipping over €75</span>
            </div>

            <span className="hidden sm:block">•</span>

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

export default Footer;