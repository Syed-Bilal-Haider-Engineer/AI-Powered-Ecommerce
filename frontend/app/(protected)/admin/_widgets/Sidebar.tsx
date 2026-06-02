import { ExternalLink, LayoutDashboard, LogOut, Package } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package }
];

 export const Sidebar = ({collapsed}: {collapsed:Boolean}) => {
      const pathname = usePathname();
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 border-b border-b-cyan-100 px-4">
        {!collapsed && (
          <Link href="/">
            <span className="text-black">
           WebShop
          </span>
          </Link>
        )}
      </div>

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
                  : 'text-neutral-400 hover:border-b-cyan-100 hover:text-black'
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
  )
 }
  