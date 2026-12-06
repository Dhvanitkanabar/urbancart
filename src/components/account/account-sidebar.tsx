"use client";

import { useTransition } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { Heart, LogOut, ShoppingBag, UserRound } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Role } from "@/types";

const links = [
  { href: "/orders", label: "My Orders", icon: ShoppingBag },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account", label: "Profile", icon: UserRound },
];

export function AccountSidebar({ name, role }: { name: string; role: Role }) {
  const pathname = usePathname();

  return (
    <aside className="surface-card h-fit p-3 lg:sticky lg:top-24 lg:w-64 lg:shrink-0">
      <div className="rounded-xl bg-surface/65 px-3.5 py-3">
        <p className="text-[0.625rem] font-bold uppercase tracking-[0.18em] text-brand-strong">Account console</p>
        <p className="mt-1.5 truncate text-sm font-bold text-ink">{name}</p>
        <p className="mt-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-muted">{role}</p>
      </div>
      <nav className="mt-3 space-y-1" aria-label="Account navigation">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[0.8125rem] font-semibold transition",
                active
                  ? "bg-brand text-white shadow-[0_6px_16px_rgba(13,148,136,0.22)]"
                  : "text-muted hover:bg-surface hover:text-ink",
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon size={16} /> {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-3 border-t border-line pt-3">
        <SignOutButton className="w-full justify-start" />
      </div>
    </aside>
  );
}

export function SignOutButton({ className }: { className?: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => startTransition(() => void signOut({ callbackUrl: "/" }))}
      className={buttonStyles("ghost", "sm", className)}
    >
      <LogOut size={15} /> {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}
