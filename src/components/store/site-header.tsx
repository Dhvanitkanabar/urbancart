"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Heart, LayoutDashboard, LogOut, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { useCartStore } from "@/lib/stores/cart.store";
import { useClientHydrated } from "@/hooks/use-cart-sync";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, status } = useSession();
  const cartCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  const hydrated = useClientHydrated();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [search, setSearch] = useState("");
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setUserOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/products${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ""}`);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-elevated/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-4 px-4 md:px-8">
        <Logo />

        <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition",
                isActive(link.href) ? "bg-brand-soft text-brand-strong font-semibold" : "text-muted hover:bg-surface hover:text-ink",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={onSearch} role="search" className="ml-auto hidden max-w-xs flex-1 md:block">
          <div className="flex h-9 items-center gap-2 rounded-lg border border-line-strong bg-canvas px-3">
            <Search size={15} className="text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
            />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          {session?.user?.role === "ADMIN" && (
            <Link
              href="/admin"
              className="hidden items-center gap-1.5 rounded-lg bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand-strong sm:inline-flex"
            >
              <LayoutDashboard size={14} /> Admin
            </Link>
          )}

          <Link href="/wishlist" aria-label="Wishlist" className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface hover:text-ink">
            <Heart size={18} />
          </Link>

          <Link href="/cart" aria-label="Cart" className="relative inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3 text-xs font-semibold text-white hover:bg-brand-strong">
            <ShoppingBag size={16} />
            {hydrated && cartCount > 0 && <span>{cartCount}</span>}
          </Link>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setUserOpen((v) => !v)}
              aria-label="Account menu"
              className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-elevated text-ink hover:border-brand"
            >
              <UserRound size={17} />
            </button>

            {userOpen && (
              <div className="absolute right-0 top-11 w-52 rounded-xl border border-line bg-elevated p-1.5 shadow-lg">
                {status === "authenticated" ? (
                  <>
                    <div className="border-b border-line px-3 py-2">
                      <p className="truncate text-sm font-semibold text-ink">{session?.user?.name}</p>
                      <p className="truncate text-xs text-muted">{session?.user?.email}</p>
                    </div>
                    <Link href="/account" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-surface">
                      <UserRound size={15} /> Profile
                    </Link>
                    <Link href="/orders" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-surface">
                      <ShoppingBag size={15} /> Orders
                    </Link>
                    <button
                      type="button"
                      onClick={() => void signOut({ callbackUrl: "/" })}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-danger hover:bg-[#fee2e2]"
                    >
                      <LogOut size={15} /> Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-surface">Sign in</Link>
                    <Link href="/register" className="mt-1 block rounded-lg bg-brand px-3 py-2 text-sm font-medium text-white">Create account</Link>
                  </>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line lg:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-line bg-elevated px-4 py-3 lg:hidden" aria-label="Mobile navigation">
          <div className="flex flex-wrap gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold",
                  isActive(link.href) ? "bg-brand-soft text-brand-strong" : "bg-surface text-muted",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <form onSubmit={onSearch} className="mt-3 flex items-center gap-2 rounded-lg border border-line bg-canvas px-3 py-2 md:hidden">
            <Search size={15} className="text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products"
              className="w-full bg-transparent text-sm focus:outline-none"
            />
          </form>
        </nav>
      )}
    </header>
  );
}
