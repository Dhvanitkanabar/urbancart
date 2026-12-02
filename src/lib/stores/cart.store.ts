"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItemDTO } from "@/types";

type CartStore = {
  items: CartItemDTO[];
  addItem: (item: CartItemDTO) => void;
  removeItem: (productId: string, variant: string) => void;
  increaseQuantity: (productId: string, variant: string) => void;
  decreaseQuantity: (productId: string, variant: string) => void;
  clearCart: () => void;
  setItems: (items: CartItemDTO[]) => void;
};

const itemKey = (productId: string, variant: string) => `${productId}::${variant}`;

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          if (item.stock <= 0) return state;
          const key = itemKey(item.productId, item.variant);
          const existing = state.items.find((entry) => itemKey(entry.productId, entry.variant) === key);
          if (existing) {
            return {
              items: state.items.map((entry) =>
                itemKey(entry.productId, entry.variant) === key
                  ? { ...entry, quantity: Math.min(existing.quantity + item.quantity, item.stock) }
                  : entry,
              ),
            };
          }
          return { items: [...state.items, { ...item, quantity: Math.min(item.quantity, item.stock) }] };
        }),
      removeItem: (productId, variant) =>
        set((state) => ({
          items: state.items.filter((entry) => itemKey(entry.productId, entry.variant) !== itemKey(productId, variant)),
        })),
      increaseQuantity: (productId, variant) =>
        set((state) => ({
          items: state.items.map((entry) =>
            itemKey(entry.productId, entry.variant) === itemKey(productId, variant)
              ? { ...entry, quantity: Math.min(entry.quantity + 1, Math.max(entry.stock, 1)) }
              : entry,
          ),
        })),
      decreaseQuantity: (productId, variant) =>
        set((state) => ({
          items: state.items.map((entry) =>
            itemKey(entry.productId, entry.variant) === itemKey(productId, variant)
              ? { ...entry, quantity: Math.max(entry.quantity - 1, 1) }
              : entry,
          ),
        })),
      clearCart: () => set({ items: [] }),
      setItems: (items) => set({ items }),
    }),
    {
      name: "urbancart-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export function getCartSnapshot() {
  return useCartStore.getState().items;
}
