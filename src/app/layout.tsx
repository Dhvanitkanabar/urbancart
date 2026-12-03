import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/auth-provider";
import { CartSync } from "@/hooks/use-cart-sync";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "UrbanCart — Everyday Essentials Online Store",
    template: "%s | UrbanCart",
  },
  description: "Shop electronics, bags, fashion, and home essentials with fast delivery and order tracking.",
  icons: { icon: "/images/logo.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        <AuthProvider>
          <CartSync />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
