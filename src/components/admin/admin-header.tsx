"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const mobileLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/reviews", label: "Reviews", icon: MessageSquare },
];

export function AdminHeader({
  operator,
}: {
  operator: { name?: string | null; email?: string | null; role: "USER" | "ADMIN" };
}) {
  const router = useRouter();
  const [scope, setScope] = useState("orders");
  const [search, setSearch] = useState("");

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = search.trim();
    router.push(`/admin/${scope}${term ? `?search=${encodeURIComponent(term)}` : ""}`);
  };

  return (
    <header className="shell-panel fixed inset-x-0 top-0 z-30 h-16 border-x-0 border-t-0 lg:left-64">
      <div className="flex h-full items-center gap-3 px-4 md:px-6">
        <details className="relative lg:hidden">
          <summary className="shell-nav-item cursor-pointer list-none px-2.5" aria-label="Open admin navigation">
            <Menu size={18} />
          </summary>
          <nav
            className="absolute left-0 top-11 w-56 rounded-2xl border border-white/10 bg-[#0a1917]/95 p-2 shadow-dialog backdrop-blur-xl"
            aria-label="Mobile admin navigation"
          >
            {mobileLinks.map((item) => (
              <Link key={item.href} href={item.href} className="shell-nav-item">
                <item.icon size={15} />
                {item.label}
              </Link>
            ))}
            <Link href="/" className="shell-nav-item">
              Back to storefront
            </Link>
          </nav>
        </details>

        <div className="hidden shrink-0 lg:block">
          <p className="text-[0.625rem] font-bold uppercase tracking-[0.2em] text-brand-warm/75">Workspace</p>
          <p className="text-sm font-semibold text-white">UrbanCart admin</p>
        </div>

        <form className="ml-auto flex h-9 min-w-0 max-w-md flex-1 items-center gap-2 rounded-md border border-white/10 bg-white/10 px-2" onSubmit={submitSearch} role="search">
          <label htmlFor="admin-search-scope" className="sr-only">Search area</label>
          <select
            id="admin-search-scope"
            value={scope}
            onChange={(event) => setScope(event.target.value)}
            className="shrink-0 rounded border-none bg-transparent text-[0.75rem] font-semibold text-white/75 outline-none"
          >
            <option value="orders" className="bg-[#0a1917] text-white">Orders</option>
            <option value="products" className="bg-[#0a1917] text-white">Products</option>
            <option value="reviews" className="bg-[#0a1917] text-white">Reviews</option>
          </select>
          <span className="h-4 w-px bg-white/15" />
          <label htmlFor="admin-search" className="sr-only">Search the command center</label>
          <input
            id="admin-search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search records..."
            className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/45 focus:outline-none"
          />
          <button type="submit" className="grid h-7 w-7 shrink-0 place-items-center rounded text-white/70 hover:bg-white/10 hover:text-white" aria-label="Submit search">
            <Search size={15} />
          </button>
        </form>

        <div className="hidden shrink-0 items-center gap-2 border-l border-white/10 pl-3 md:flex">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-brand-warm">
            <ShieldCheck size={16} />
          </div>
          <div className="max-w-[10rem]">
            <p className="truncate text-[0.75rem] font-bold text-white">{operator.name || "Operator"}</p>
            <p className="truncate text-[0.625rem] text-white/55">{operator.email}</p>
          </div>
          <span className={cn("rounded-full bg-brand px-2 py-0.5 text-[0.625rem] font-extrabold tracking-[0.08em] text-white")}>
            {operator.role}
          </span>
        </div>

        <button
          type="button"
          onClick={() => void signOut({ callbackUrl: "/" })}
          className="shell-nav-item shrink-0 px-2.5 hover:bg-white/10"
          aria-label="Log out"
          title="Log out"
        >
          <LogOut size={17} />
        </button>
      </div>
    </header>
  );
}
