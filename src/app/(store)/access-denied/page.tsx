import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Access denied",
  description: "You do not have permission to view this area of UrbanCart.",
};

export default function AccessDeniedPage() {
  return (
    <div className="grid min-h-[65vh] place-items-center px-4 py-8">
      <div className="surface-card w-full max-w-2xl overflow-hidden">
        <div className="bg-[#0a1917] p-8 text-white md:p-12">
          <div className="flex items-center justify-between gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-white/10">
              <Lock size={22} />
            </span>
            <Badge tone="brand">403 — Restricted</Badge>
          </div>
          <h1 className="mt-8 text-3xl font-bold tracking-tight md:text-4xl">You do not have access to this area.</h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">
            This section is reserved for authorised accounts. If you believe this is a mistake, sign in with the correct account or return to the public storefront.
          </p>
        </div>
        <div className="p-8 md:p-10">
          <div className="flex flex-wrap gap-3">
            <Link href="/" className={buttonStyles("primary", "lg")}>
              Back to store <ArrowRight size={16} />
            </Link>
            <Link href="/login" className={buttonStyles("outline", "lg")}>
              Go to login
            </Link>
          </div>
          <div className="mt-8 flex items-start gap-3 rounded-lg border border-line bg-surface p-4">
            <ShieldCheck size={17} className="mt-0.5 shrink-0 text-brand-strong" />
            <p className="text-xs leading-6 text-muted">
              Public pages, your cart and product browsing remain available to everyone. Account and admin sections require the correct role.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
