"use client";

import {
  ShoppingCart,
  Menu,
  User,
  LogOut,
  LayoutDashboard,
  X,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export function Navbar() {
  const [open, setOpen] = useState(false);

  const cartCount = 3; 

  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-serif text-2xl font-bold tracking-tight text-neutral-900"
        >
          Webshop<span className="text-amber-600">.</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-neutral-700 hover:text-neutral-900"
          >
            Home
          </Link>

          <Link
            href="/products"
            className="text-sm font-medium text-neutral-700 hover:text-neutral-900"
          >
            Shop
          </Link>

          <Link
            href="/categories"
            className="text-sm font-medium text-neutral-700 hover:text-neutral-900"
          >
            Categories
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden items-center gap-1 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 transition hover:bg-amber-100 md:flex">
            <LayoutDashboard size={14} />
            Admin
          </button>

          <button
            aria-label="User"
            className="hidden h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700 hover:bg-neutral-200 md:flex"
          >
            <User size={18} />
          </button>
          <button
            aria-label="Cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
          >
            <ShoppingCart size={18} />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-600 text-[10px] font-bold text-white">
              {cartCount}
            </span>
          </button>

          <button
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-neutral-700 hover:bg-neutral-100 md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-neutral-700">

            <Link href="/" onClick={() => setOpen(false)}>
              Home
            </Link>

            <Link href="/products" onClick={() => setOpen(false)}>
              Shop
            </Link>

            <Link href="/categories" onClick={() => setOpen(false)}>
              Categories
            </Link>

            <div className="h-px bg-neutral-200" />

            <div className="flex items-center gap-2">
              <User size={16} />
              Profile
            </div>

            <div className="flex items-center gap-2 text-red-500">
              <LogOut size={16} />
              Logout
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;