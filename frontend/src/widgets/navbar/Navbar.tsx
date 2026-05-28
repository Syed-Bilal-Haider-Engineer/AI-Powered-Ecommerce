"use client";
import {
  ShoppingCart,
  Menu,
  User,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="shrink-0 font-serif text-2xl font-bold tracking-tight text-neutral-900">
          Webshop<span className="text-amber-600">.</span>
        </div>
        <div className="hidden items-center gap-1 md:flex">
          <button className="rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-900">
            Home
          </button>

          <button className="rounded-lg px-4 py-2 text-sm font-medium text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900">
            Shop
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button className="hidden items-center gap-1 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 transition hover:bg-amber-100 md:flex">
            <LayoutDashboard size={14} />
            Admin
          </button>

          <div className="hidden items-center gap-2 md:flex text-sm font-medium text-neutral-600">
            <User size={16} />
            Bilal
          </div>
          <button className="hidden items-center gap-1 text-sm text-neutral-500 transition hover:text-neutral-900 md:flex">
            <LogOut size={16} />
            Sign out
          </button>
          <button className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700 hover:bg-neutral-200">
            <ShoppingCart size={18} />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-600 text-[10px] font-bold text-white">
              3
            </span>
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-xl text-neutral-700 hover:bg-neutral-100 md:hidden">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;