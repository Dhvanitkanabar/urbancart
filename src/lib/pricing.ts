import type { CartItemDTO } from "@/types";

export const SHIPPING_FEE = 99;
export const FREE_SHIPPING_THRESHOLD = 999;

export function calculateTotals(items: Pick<CartItemDTO, "price" | "quantity">[]) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return {
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
  };
}
