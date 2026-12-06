"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  ClipboardList,
  LayoutDashboard,
  MessageSquare,
  Package,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/reviews", label: "Reviews", icon: MessageSquare },
];

export function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <aside
      className="shell-panel fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-y-0 border-l-0 lg:flex"
      aria-label="Admin navigation"
    >
      <div className="flex h-16 shrink-0 items-center border-b border-white/10 px-5">
        <Logo inverse />
      </div>

      <div className="px-5 pb-2 pt-6">
        <p className="text-[0.625rem] font-bold uppercase tracking-[0.22em] text-brand-warm/75">Operations</p>
        <p className="mt-2 text-sm font-semibold text-white">Store console</p>
      </div>

      <nav className="mt-4 flex-1 space-y-1 overflow-y-auto px-3" aria-label="Admin sections">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shell-nav-item"
            data-active={isActive(item.href)}
            aria-current={isActive(item.href) ? "page" : undefined}
          >
            <item.icon size={16} />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="m-3 space-y-3">
        <div className="rounded-lg border border-white/10 bg-white/5 p-3">
          <div className="flex items-center gap-2 text-white">
            <Activity size={15} className="text-brand-warm" />
            <span className="text-[0.6875rem] font-bold uppercase tracking-[0.12em]">Systems live</span>
          </div>
          <p className="mt-2 text-[0.6875rem] leading-4 text-white/55">
            Ledger, catalog, and order workflows are online.
          </p>
        </div>
        <div className="flex items-center gap-2 border-t border-white/10 px-2 pt-3 text-[0.6875rem] text-white/60">
          <ShieldCheck size={14} className="text-brand-warm" />
          Admin session active
        </div>
        <Link href="/" className={cn("shell-nav-item", "w-full")}>
          <ArrowLeft size={16} />
          Back to storefront
        </Link>
      </div>
    </aside>
  );
}
