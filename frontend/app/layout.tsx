import "./globals.css";
import type { Metadata } from "next";
import LayoutWrapper from "./../src/shared/layoutWrapper";
import Providers from "./_providers/QueryProvider";
import { CartProvider } from "./../src/context/cart-context";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, Bounce } from "react-toastify";
import { ChatWidget } from "@/src/features/chatbot/ChatWidget";

export const metadata: Metadata = {
  title: {
    default: "WebShop — Curated E-Commerce",
    template: "%s | WebShop",
  },
  description:
    "A full-stack e-commerce portfolio project with product search, cart, authentication, Stripe checkout, and admin dashboard.",
  keywords: ["e-commerce", "nextjs", "portfolio", "webshop", "stripe"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#faf9f7] text-neutral-900">
        <Providers>
          <CartProvider>
            <LayoutWrapper>{children}</LayoutWrapper>
            <ChatWidget />
          </CartProvider>
        </Providers>
        <div id="portal-root" />
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce}
        />
      </body>
    </html>
  );
}
