'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  ChevronLeft,
  ChevronRight,
  Menu,
} from 'lucide-react';
import { Sidebar } from './_widgets/Sidebar';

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

  const sidebarWidth = collapsed ? 'w-[110px]' : 'w-[240px]';

  return (
    <div className="flex min-h-screen bg-white text-white">
      <aside
        className={`relative hidden border-r border-b-cyan-100 bg-white overflow-hidden
           transition-all duration-300 lg:flex lg:flex-col ${sidebarWidth}`}>
        <Sidebar collapsed={collapsed}/>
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
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="absolute inset-0 bg-white/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />

          <aside className="relative flex h-full w-80 flex-col border-b-cyan-100 bg-white-900 overflow-hidden">
            <Sidebar collapsed={collapsed} />
          </aside>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-b-cyan-100 bg-white px-5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-neutral-400 transition  lg:hidden"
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
        <main className="flex-1 overflow-y-auto bg-white p-6">
          {children}
        </main>
      </div>
    </div>
  );
}