"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Check, Loader2, Truck } from "lucide-react";
import { placeOrderAction } from "@/actions/order.actions";
import { buttonStyles } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { checkoutSchema, type CheckoutInput } from "@/lib/validations";
import type { CartDTO } from "@/types";

export function CheckoutForm({ cart }: { cart: CartDTO }) {
  const [pending, startTransition] = useTransition();
  const [locked, setLocked] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [serverFieldErrors, setServerFieldErrors] = useState<Record<string, string[]>>({});
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      paymentMethod: "COD",
    },
  });

  const fieldError = (name: keyof CheckoutInput) =>
    errors[name]?.message ?? serverFieldErrors[name]?.[0];

  const onSubmit = (values: CheckoutInput) => {
    if (locked || pending || isSubmitting) return;
    setLocked(true);
    setFailure(null);
    setServerFieldErrors({});

    startTransition(async () => {
      const result = await placeOrderAction(values);
      if (!result.success) {
        setFailure(result.message);
        setServerFieldErrors(result.fieldErrors ?? {});
        setLocked(false);
      }
    });
  };

  const busy = locked || pending || isSubmitting;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section className="surface-card p-5 sm:p-6">
        <p className="eyebrow">Step 01 / Delivery</p>
        <h2 className="mt-2 text-lg font-bold text-ink">Shipping details</h2>
        <p className="mt-1 text-sm text-muted">We will use these details to deliver your order.</p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5" aria-busy={busy}>
          {failure && (
            <p role="alert" className="field-error rounded-md bg-[#fee2e2] px-3 py-2.5">
              <AlertCircle size={15} /> {failure}
            </p>
          )}

          <div>
            <label htmlFor="checkout-fullName" className="field-label">Full name</label>
            <input
              id="checkout-fullName"
              type="text"
              autoComplete="name"
              placeholder="Recipient name"
              className="field-base"
              aria-invalid={Boolean(fieldError("fullName"))}
              aria-describedby={fieldError("fullName") ? "checkout-fullName-error" : undefined}
              {...register("fullName")}
            />
            {fieldError("fullName") && (
              <p id="checkout-fullName-error" role="alert" className="field-error">
                <AlertCircle size={13} /> {fieldError("fullName")}
              </p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="checkout-phone" className="field-label">Mobile number</label>
              <input
                id="checkout-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="10-digit mobile number"
                className="field-base"
                aria-invalid={Boolean(fieldError("phone"))}
                aria-describedby={fieldError("phone") ? "checkout-phone-error" : undefined}
                {...register("phone")}
              />
              {fieldError("phone") && (
                <p id="checkout-phone-error" role="alert" className="field-error">
                  <AlertCircle size={13} /> {fieldError("phone")}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="checkout-pincode" className="field-label">Pincode</label>
              <input
                id="checkout-pincode"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                placeholder="6-digit pincode"
                className="field-base"
                aria-invalid={Boolean(fieldError("pincode"))}
                aria-describedby={fieldError("pincode") ? "checkout-pincode-error" : undefined}
                {...register("pincode")}
              />
              {fieldError("pincode") && (
                <p id="checkout-pincode-error" role="alert" className="field-error">
                  <AlertCircle size={13} /> {fieldError("pincode")}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="checkout-address" className="field-label">Address line</label>
            <textarea
              id="checkout-address"
              rows={3}
              autoComplete="street-address"
              placeholder="Flat, building, street, landmark"
              className="field-base resize-none"
              aria-invalid={Boolean(fieldError("address"))}
              aria-describedby={fieldError("address") ? "checkout-address-error" : undefined}
              {...register("address")}
            />
            {fieldError("address") && (
              <p id="checkout-address-error" role="alert" className="field-error">
                <AlertCircle size={13} /> {fieldError("address")}
              </p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="checkout-city" className="field-label">City</label>
              <input
                id="checkout-city"
                type="text"
                autoComplete="address-level2"
                placeholder="City"
                className="field-base"
                aria-invalid={Boolean(fieldError("city"))}
                aria-describedby={fieldError("city") ? "checkout-city-error" : undefined}
                {...register("city")}
              />
              {fieldError("city") && (
                <p id="checkout-city-error" role="alert" className="field-error">
                  <AlertCircle size={13} /> {fieldError("city")}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="checkout-state" className="field-label">State</label>
              <input
                id="checkout-state"
                type="text"
                autoComplete="address-level1"
                placeholder="State"
                className="field-base"
                aria-invalid={Boolean(fieldError("state"))}
                aria-describedby={fieldError("state") ? "checkout-state-error" : undefined}
                {...register("state")}
              />
              {fieldError("state") && (
                <p id="checkout-state-error" role="alert" className="field-error">
                  <AlertCircle size={13} /> {fieldError("state")}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-line bg-surface p-4">
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-strong">
                <Truck size={18} />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">Cash on Delivery</p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  Pay only when your order arrives. No payment gateway is used.
                </p>
              </div>
              <Check size={16} className="ml-auto mt-1 shrink-0 text-brand-strong" />
            </div>
            <input type="hidden" {...register("paymentMethod")} />
          </div>

          <button type="submit" disabled={busy} className={buttonStyles("primary", "lg", "w-full")}>
            {busy ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
            {busy ? "Placing order…" : `Place order · ${formatCurrency(cart.total)}`}
          </button>
        </form>
      </section>

      <aside className="surface-card h-fit p-5 lg:sticky lg:top-24">
        <p className="eyebrow">Order summary</p>
        <h2 className="mt-2 text-lg font-bold text-ink">{cart.itemCount} items</h2>
        <div className="mt-5 space-y-4">
          {cart.items.map((item) => (
            <div key={`${item.productId}-${item.variant}`} className="flex gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-line bg-surface">
                <Image
                  src={item.image || "/images/logo.svg"}
                  alt={item.name}
                  fill
                  unoptimized
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">{item.name}</p>
                <p className="mt-0.5 text-xs text-muted">{item.variant} · Qty {item.quantity}</p>
              </div>
              <p className="text-sm font-bold text-ink">{formatCurrency(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-2 border-t border-line pt-5 text-sm">
          <div className="flex items-center justify-between text-muted">
            <span>Subtotal</span>
            <span>{formatCurrency(cart.subtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-muted">
            <span>Shipping</span>
            <span>{cart.shippingFee === 0 ? "Free" : formatCurrency(cart.shippingFee)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-line pt-3 text-base font-bold text-ink">
            <span>Total</span>
            <span>{formatCurrency(cart.total)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
