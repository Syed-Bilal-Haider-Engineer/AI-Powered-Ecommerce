'use client';

import { usePathname } from 'next/navigation';
import { Navbar } from '@/src/widgets/navbar/Navbar';
import Footer from '@/src/widgets/footer/Footer';

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const hideLayout =
    pathname.startsWith('/admin') ||
    pathname === '/login' ||
    pathname === '/signup';

  return (
    <>
      {!hideLayout && <Navbar />}

      <main className="flex-1">{children}</main>

      {!hideLayout && <Footer />}
    </>
  );
}