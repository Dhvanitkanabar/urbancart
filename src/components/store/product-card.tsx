"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, Heart, ShoppingBag } from "lucide-react";
import { useClientHydrated } from "@/hooks/use-cart-sync";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { buttonStyles } from "@/components/ui/button";
import { useCartStore } from "@/lib/stores/cart.store";
import { useWishlistStore } from "@/lib/stores/wishlist.store";
import { formatCurrency } from "@/lib/utils";
import type { ProductDTO } from "@/types";

export function ProductCard({ product }: { product: ProductDTO }) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const wishlisted = useWishlistStore((state) => state.items.some((item) => item.id === product.id));
  const mounted = useClientHydrated();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleAdd = () => {
    if (product.stock <= 0 || !product.variants.length) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0] ?? "",
      variant: product.variants[0].label,
      quantity: 1,
      stock: product.stock,
    });
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="surface-card surface-card-hover group relative flex flex-col overflow-hidden">
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/3.6] overflow-hidden bg-surface">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 to-transparent" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          {product.badge ? <Badge tone="brand">{product.badge}</Badge> : <span />}
          {product.stock <= 5 && product.stock > 0 && <Badge tone="warning">Only {product.stock} left</Badge>}
          {product.stock <= 0 && <Badge tone="danger">Sold out</Badge>}
        </div>
      </Link>

      <button
        type="button"
        onClick={() =>
          toggleWishlist({
            id: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.images[0] ?? "",
          })
        }
        aria-label={mounted && wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-white/50 bg-elevated/90 text-muted shadow-sm backdrop-blur transition hover:scale-105 hover:border-brand hover:text-brand"
      >
        <Heart size={15} className={mounted && wishlisted ? "fill-danger text-danger" : ""} />
      </button>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-brand-strong">{product.brand}</span>
          <Rating value={product.rating} count={product.numReviews} size={12} />
        </div>
        <Link href={`/products/${product.slug}`} className="mt-2 line-clamp-2 text-[0.9375rem] font-bold leading-snug text-ink transition hover:text-brand-strong">
          {product.name}
        </Link>
        <p className="mt-1 text-xs text-muted">{product.category} · {product.subCategory}</p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line/70 pt-3.5">
          <div>
            <p className="text-base font-extrabold tracking-tight text-ink">{formatCurrency(product.price)}</p>
            <p className="text-[0.65rem] text-muted">{product.variants.length} option{product.variants.length === 1 ? "" : "s"}</p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            disabled={product.stock <= 0}
            className={buttonStyles("primary", "sm", "rounded-xl")}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? <Check size={14} /> : <ShoppingBag size={14} />}
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}
