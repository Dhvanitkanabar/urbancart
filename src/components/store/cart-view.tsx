"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { QuantityControls } from "@/components/store/quantity-controls";
import { useClientHydrated } from "@/hooks/use-cart-sync";
import { useCartStore } from "@/lib/stores/cart.store";
import { FREE_SHIPPING_THRESHOLD, calculateTotals } from "@/lib/pricing";
import { formatCurrency } from "@/lib/utils";
import type { CartItemDTO } from "@/types";

export function CartView({ items }: { items: CartItemDTO[] }) {
  const router = useRouter();
  const { status } = useSession();
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const totals = calculateTotals(items);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.subtotal);

  const checkout = () => {
    router.push(status === "authenticated" ? "/checkout" : `/login?callbackUrl=${encodeURIComponent("/checkout")}`);
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Your selection</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink md:text-4xl">Shopping cart</h1>
          <p className="mt-2 text-sm text-muted">
            {itemCount} item{itemCount === 1 ? "" : "s"} ready for checkout
          </p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-danger"
          >
            <Trash2 size={15} /> Clear cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="Your cart is empty"
            description="Browse the catalog and add a few essentials. Your cart will be saved on this device."
            actionLabel="Browse products"
            actionHref="/products"
            icon={<ShoppingBag size={24} />}
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-3">
            {items.map((item) => (
              <article key={`${item.productId}-${item.variant}`} className="surface-card flex gap-4 p-3 md:p-4">
                <Link href={`/products/${item.slug || item.productId}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-surface md:h-28 md:w-28">
                  <Image src={item.image} alt={item.name} fill sizes="112px" className="object-cover" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link href={`/products/${item.slug || item.productId}`} className="text-sm font-bold text-ink transition hover:text-brand-strong">
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs text-muted">Variant: {item.variant}</p>
                      <p className="mt-1 text-sm font-bold text-ink">{formatCurrency(item.price)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId, item.variant)}
                      aria-label={`Remove ${item.name}`}
                      className="grid h-8 w-8 place-items-center rounded-md text-muted transition hover:bg-[#fee2e2] hover:text-danger"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <QuantityControls
                      quantity={item.quantity}
                      stock={item.stock}
                      compact
                      onChange={(quantity) => {
                        if (quantity < item.quantity) decreaseQuantity(item.productId, item.variant);
                        else if (quantity > item.quantity) increaseQuantity(item.productId, item.variant);
                      }}
                    />
                    <p className="text-sm font-extrabold text-ink">{formatCurrency(item.price * item.quantity)}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="surface-card h-fit p-5 lg:sticky lg:top-24">
            <p className="eyebrow">Order summary</p>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between text-muted">
                <span>Subtotal</span>
                <span className="font-semibold text-ink">{formatCurrency(totals.subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-muted">
                <span>Shipping</span>
                <span className="font-semibold text-ink">
                  {totals.shippingFee === 0 ? "Free" : formatCurrency(totals.shippingFee)}
                </span>
              </div>
              <div className="border-t border-line pt-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-ink">Total</span>
                  <span className="text-xl font-extrabold text-ink">{formatCurrency(totals.total)}</span>
                </div>
              </div>
            </div>

            {remainingForFreeShipping > 0 ? (
              <div className="mt-5 rounded-lg border border-line bg-surface p-3 text-xs leading-5 text-muted">
                Add {formatCurrency(remainingForFreeShipping)} more for free shipping.
              </div>
            ) : (
              <div className="mt-5 rounded-lg border border-line bg-surface p-3 text-xs font-semibold text-[#016630]">
                Free shipping unlocked.
              </div>
            )}

            <button type="button" onClick={checkout} className={buttonStyles("primary", "lg", "mt-5 w-full")}>
              Proceed to Checkout <ArrowRight size={16} />
            </button>
            <p className="mt-3 text-center text-xs text-muted">
              {status === "authenticated" ? "Saved to your account and ready to place." : "You will be asked to sign in first."}
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}

export function CartPage() {
  const hydrated = useClientHydrated();
  const items = useCartStore((state) => state.items);

  if (!hydrated) {
    return (
      <div className="animate-pulse">
        <div className="skeleton h-3 w-28 rounded" />
        <div className="skeleton mt-4 h-10 w-64 rounded-lg" />
        <div className="skeleton mt-4 h-4 w-48 rounded" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-3">
            {Array.from({ length: 2 }, (_, index) => (
              <div key={index} className="surface-card flex gap-4 p-4">
                <div className="skeleton h-24 w-24 shrink-0 rounded-lg" />
                <div className="flex-1 space-y-3">
                  <div className="skeleton h-4 w-2/3 rounded" />
                  <div className="skeleton h-3 w-1/3 rounded" />
                  <div className="skeleton h-8 w-28 rounded-md" />
                </div>
              </div>
            ))}
          </div>
          <div className="surface-card h-64" />
        </div>
      </div>
    );
  }

  return <CartView items={items} />;
}
