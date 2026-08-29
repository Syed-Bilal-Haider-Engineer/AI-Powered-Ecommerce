"use client";

import {
  ShoppingCart,
  Menu,
  User,
  LayoutDashboard,
  X,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useCart } from "../../context/cart-context";
import { useAuthState } from "@/src/hooks/useAuthState";
import { usePathname } from "next/navigation";

const CartDrawer = dynamic(() => import("../../features/cart/Cart"), {
  ssr: false,
});

export default function Navbar() {
  const path = usePathname();

  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const { status, user, isAdmin } = useAuthState();
  const { cart } = useCart();

  const isAuthenticated = status === 'authenticated';
  const isLoading = status === 'loading';
  const cartItemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  if (isLoading) {
    return <nav className="h-16 bg-white/80 backdrop-blur-xl" />;
  }

  const isActive = (href: string) => {
    if (href === "/") return path === "/";
    return path.startsWith(href);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-neutral-100 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
          <Link
            href="/"
            className="font-serif text-2xl font-bold text-neutral-900"
          >
            WebShop<span className="text-amber-600">.</span>
          </Link>

          <div className="hidden gap-7 text-sm font-medium text-neutral-700 md:flex">
            <Link
              href="/"
              className={`transition ${
                isActive("/")
                  ? "text-amber-600 font-semibold"
                  : "text-neutral-700 hover:text-neutral-900"
              }`}
            >
              Home
            </Link>
            <Link
              href="/products"
              className={`transition ${
                isActive("/products")
                  ? "text-amber-600 font-semibold"
                  : "text-neutral-700 hover:text-neutral-900"
              }`}
            >
              Shop
            </Link>
            {isAuthenticated && (
              <>
                <Link
                  href="/order"
                  className={`transition ${
                    isActive("/order")
                      ? "text-amber-600 font-semibold"
                      : "text-neutral-700 hover:text-neutral-900"
                  }`}
                >
                  Orders
                </Link>
                <Link
                  href="/profile"
                  className={`transition ${
                    isActive("/profile")
                      ? "text-amber-600 font-semibold"
                      : "text-neutral-700 hover:text-neutral-900"
                  }`}
                >
                  Profile
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <Link
                href="/admin"
                className="hidden items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 transition hover:bg-amber-100 md:flex"
              >
                <LayoutDashboard size={14} />
                Admin
              </Link>
            )}

            {!isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen((p) => !p)}
                  className="flex items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
                >
                  <User size={16} />
                  Sign in
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl border border-neutral-100 bg-white shadow-lg">
                    <Link
                      href="/login"
                      onClick={() => setUserMenuOpen(false)}
                      className="block px-4 py-3 text-sm font-medium transition hover:bg-neutral-50"
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/signup"
                      onClick={() => setUserMenuOpen(false)}
                      className="block border-t border-neutral-100 px-4 py-3 text-sm font-medium transition hover:bg-neutral-50"
                    >
                      Sign up
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/profile"
                className="flex items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
              >
                <User size={16} />
                <span className="hidden max-w-[120px] truncate sm:inline">{user?.name}</span>
                <span className="sm:hidden">Profile</span>
              </Link>
            )}

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 transition hover:bg-neutral-200"
              aria-label="Open shopping cart"
            >
              <ShoppingCart size={18} />
              {cartItemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-600 px-1 text-[10px] font-bold text-white">
                  {cartItemCount}
                </span>
              )}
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
          <div className="border-t border-neutral-100 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-4 text-sm font-medium text-neutral-700">
              <Link href="/" onClick={() => setMobileOpen(false)}>
                Home
              </Link>
              <Link href="/products" onClick={() => setMobileOpen(false)}>
                Shop
              </Link>
              {isAuthenticated && (
                <>
                  <Link href="/order" onClick={() => setMobileOpen(false)}>
                    Orders
                  </Link>
                  <Link href="/profile" onClick={() => setMobileOpen(false)}>
                    Profile
                  </Link>
                </>
              )}
              {isAdmin && (
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="text-amber-700"
                >
                  Admin Panel
                </Link>
              )}
              <div className="h-px bg-neutral-100" />
              {!isAuthenticated ? (
                <>
                  <Link href="/login" onClick={() => setMobileOpen(false)}>
                    Login
                  </Link>
                  <Link href="/signup" onClick={() => setMobileOpen(false)}>
                    Sign up
                  </Link>
                </>
              ) : (
                <Link href="/profile" onClick={() => setMobileOpen(false)}>
                  My profile
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>

      {cartOpen && <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />}
    </>
  );
}
