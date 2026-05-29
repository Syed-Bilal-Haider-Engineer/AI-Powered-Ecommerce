import './globals.css';
import LayoutWrapper from './../src/shared/layoutWrapper';
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-screen bg-[#faf9f7] text-neutral-900">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}