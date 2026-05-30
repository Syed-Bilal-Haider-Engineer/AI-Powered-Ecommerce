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
import { useLogout, useCurrentUser } from "@/src/features/auth/queries/auth.queries";
import Cart from './../../features/cart/Cart';

export function Navbar() {
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { data: user, isLoading } = useCurrentUser();
  console.log("data current user ==>",user)
  const logoutMutation = useLogout();

  const isAuthenticated = !!user;

  const cartCount = 3;

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      setUserMenuOpen(false);
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  if (isLoading) {
    return (
      <nav className="h-16  bg-white/80 backdrop-blur-xl" />
    );
  }

  return ( <>
    <nav className="sticky top-0 z-50  bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          Webshop<span className="text-amber-600">.</span>
        </Link>
        <div className="hidden md:flex gap-6 text-sm text-neutral-700">
          <Link href="/">Home</Link>
          <Link href="/products">Shop</Link>
          <Link href="/categories">Categories</Link>
        </div>
        <div className="flex items-center gap-3 relative">
          {isAuthenticated && user?.role === "ADMIN" && (
            <Link
              href="/admin"
              className="hidden md:flex items-center gap-1 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700"
            >
              <LayoutDashboard size={14} />
              Admin
            </Link>
          )}
          {!isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen((p) => !p)}
                className="flex items-center gap-2 rounded-xl bg-neutral-100 px-3 py-2 text-sm"
              >
                <User size={16} />
                Create Account
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-44 rounded-xl  bg-white shadow-lg overflow-hidden">
                  <Link
                    href="/login"
                    onClick={() => setUserMenuOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    Login
                  </Link>

                  <Link
                    href="/signup"
                    onClick={() => setUserMenuOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    Signup
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={handleLogout}
              disabled={logoutMutation.isPending}
              className="flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600 hover:bg-red-100"
            >
              <LogOut size={16} />
              {logoutMutation.isPending ? "Logging out..." : "Logout"}
            </button>
          )}
          <button onClick={() => setCartOpen(true)} className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100">
            <ShoppingCart size={18} />
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-600 text-[10px] font-bold text-white">
              {cartCount}
            </span>
          </button>
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="flex h-10 w-10 items-center justify-center rounded-xl md:hidden"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="border-t bg-white px-4 py-3 md:hidden text-sm">
          <div className="flex flex-col gap-3 text-neutral-700">

            <Link href="/" onClick={() => setMobileOpen(false)}>
              Home
            </Link>

            <Link href="/products" onClick={() => setMobileOpen(false)}>
              Shop
            </Link>

            <Link href="/categories" onClick={() => setMobileOpen(false)}>
              Categories
            </Link>

            <div className="h-px bg-neutral-200" />

            {!isAuthenticated ? (
              <>
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  Login
                </Link>
                <Link href="/signup" onClick={() => setMobileOpen(false)}>
                  Signup
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="text-left text-red-600"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
    {cartOpen && (
  <Cart open={cartOpen} onClose={() => setCartOpen(false)} />
)}
    </>
  );
}