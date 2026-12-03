import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({
  compact = false,
  inverse = false,
  className,
}: {
  compact?: boolean;
  inverse?: boolean;
  className?: string;
}) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5", className)} aria-label="UrbanCart home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">
        <ShoppingBag size={18} />
      </span>
      {!compact && (
        <span className={cn("text-lg font-bold tracking-tight", inverse ? "text-white" : "text-ink")}>
          Urban<span className={inverse ? "text-brand-warm" : "text-brand-strong"}>Cart</span>
        </span>
      )}
    </Link>
  );
}
