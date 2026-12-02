"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type WishlistItem = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
};

type WishlistStore = {
  items: WishlistItem[];
  addItem: (item: WishlistItem) => void;
  removeItem: (id: string) => void;
  toggleItem: (item: WishlistItem) => void;
  isWishlisted: (id: string) => boolean;
  clear: () => void;
};

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) =>
        set((state) => ({
          items: state.items.some((entry) => entry.id === item.id) ? state.items : [...state.items, item],
        })),
      removeItem: (id) => set((state) => ({ items: state.items.filter((entry) => entry.id !== id) })),
      toggleItem: (item) => {
        const exists = get().items.some((entry) => entry.id === item.id);
        if (exists) get().removeItem(item.id);
        else get().addItem(item);
      },
      isWishlisted: (id) => get().items.some((entry) => entry.id === id),
      clear: () => set({ items: [] }),
    }),
    {
      name: "urbancart-wishlist",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
