"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useClientHydrated } from "@/hooks/use-cart-sync";
import { useWishlistStore } from "@/lib/stores/wishlist.store";
import { formatCurrency } from "@/lib/utils";

export function WishlistView() {
  const hydrated = useClientHydrated();
  const items = useWishlistStore((state) => state.items);
  const removeItem = useWishlistStore((state) => state.removeItem);

  if (!hydrated) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-busy="true">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="surface-card overflow-hidden">
            <div className="skeleton aspect-[4/3]" />
            <div className="space-y-3 p-4">
              <div className="skeleton h-4 w-1/3 rounded" />
              <div className="skeleton h-5 w-4/5 rounded" />
              <div className="skeleton h-8 w-full rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!items.length) {
    return (
      <EmptyState
        title="Your wishlist is empty"
        description="Save products you love while you browse, then come back here when you are ready to buy."
        actionLabel="Explore products"
        actionHref="/products"
        icon={<Heart size={24} />}
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <article key={item.id} className="surface-card surface-card-hover overflow-hidden">
          <Link href={`/products/${item.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-surface">
            <Image
              src={item.image || "/images/logo.svg"}
              alt={item.name}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 hover:scale-[1.05]"
            />
          </Link>
          <div className="p-4">
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-muted">Saved item</p>
            <Link
              href={`/products/${item.slug}`}
              className="mt-1.5 block truncate text-sm font-bold text-ink transition hover:text-brand-strong"
            >
              {item.name}
            </Link>
            <p className="mt-1 text-lg font-extrabold tracking-tight text-ink">{formatCurrency(item.price)}</p>
            <div className="mt-4 flex items-center gap-2">
              <Link href={`/products/${item.slug}`} className={buttonStyles("outline", "sm", "flex-1")}>
                View product
              </Link>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                aria-label={`Remove ${item.name} from wishlist`}
                className="grid h-8 w-8 place-items-center rounded-md border border-line text-muted transition hover:border-danger hover:text-danger"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
