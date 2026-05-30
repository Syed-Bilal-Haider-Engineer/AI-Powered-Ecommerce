'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  ChevronLeft,
  ChevronRight,
  Menu,
  LogOut,
  ExternalLink,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/admin/users', label: 'Users', icon: Users },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (!mounted) return null;

  const sidebarWidth = collapsed ? 'w-[72px]' : 'w-[240px]';

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-b-cyan-100 px-4">
        {!collapsed && (
          <span className="text-black">
           WebShop
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-3 border-r-cyan-100 border-r">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active =
            href === '/admin'
              ? pathname === '/admin'
              : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm 
                font-medium transition-all duration-200 ${
                active
                  ? 'bg-amber-500/10 text-amber-400'
                  : 'text-neutral-400 hover:border-b-cyan-100 hover:text-white'
              }`}
            >
              <Icon size={18} className="shrink-0" />

              {!collapsed && <span>{label}</span>}

              {collapsed && (
                <div className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-md border
                 border-b-cyan-100 px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                  {label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="space-y-1 border-t border-b-cyan-100 p-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-neutral-400 transition hover:bg-neutral-800 hover:text-white"
        >
          <ExternalLink size={16} className="shrink-0" />

          {!collapsed && <span>View Store</span>}
        </Link>

        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-neutral-400 transition hover:bg-neutral-800 hover:text-white">
          <LogOut size={16} className="shrink-0" />

          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-white text-white">
      {/* Desktop Sidebar */}
      <aside
        className={`relative hidden border-r border-b-cyan-100 bg-white transition-all duration-300 lg:flex lg:flex-col ${sidebarWidth}`}
      >
        <SidebarContent />

        {/* Collapse Button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-1/2 z-20 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-b-cyan-100 bg-white text-amber-400 shadow-lg transition hover:scale-110"
        >
          {collapsed ? (
            <ChevronRight size={14} />
          ) : (
            <ChevronLeft size={14} />
          )}
        </button>
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="absolute inset-0 bg-white/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />

          <aside className="relative flex h-full w-72 flex-col border-b-cyan-100 bg-white-900">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-b-cyan-100 bg-white px-5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-neutral-400 transition  hover:text-white lg:hidden"
            >
              <Menu size={20} />
            </button>

            <div>
              <h1 className="text-sm font-semibold tracking-wide text-white">
                Admin Panel
              </h1>

              <p className="text-xs text-neutral-500">
                Manage products, orders & users
              </p>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-white p-6">
          {children}
        </main>
      </div>
    </div>
  );
}