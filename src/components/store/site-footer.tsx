import Link from "next/link";
import { Mail, MapPin, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/ui/logo";

const groups = [
  {
    title: "Shop",
    links: [
      { label: "All products", href: "/products" },
      { label: "Categories", href: "/categories" },
      { label: "New arrivals", href: "/products?sort=newest" },
      { label: "Wishlist", href: "/wishlist" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "My orders", href: "/orders" },
      { label: "Profile", href: "/account" },
      { label: "Cart", href: "/cart" },
      { label: "Checkout", href: "/checkout" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Terms", href: "/terms" },
      { label: "Admin", href: "/admin" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-[#0a1917] text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo inverse />
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
              UrbanCart is an everyday online store with curated products, cash-on-delivery checkout, and clear order tracking.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/70">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck size={14} className="text-brand-warm" /> Cash on Delivery</span>
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-brand-warm" /> PAN India shipping</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-brand-warm">{group.title}</p>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm text-white/75 hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} UrbanCart. All rights reserved.</p>
          <p className="inline-flex items-center gap-2"><Mail size={13} className="text-brand-warm" /> support@urbancart.shop</p>
        </div>
      </div>
    </footer>
  );
}
