"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useSession } from "next-auth/react";
import { saveCartAction, syncCartAction } from "@/actions/cart.actions";
import { useCartStore } from "@/lib/stores/cart.store";

const subscribe = () => () => {};

export function useClientHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

export function CartSync() {
  const { status } = useSession();
  const hydrated = useClientHydrated();
  const items = useCartStore((state) => state.items);
  const setItems = useCartStore((state) => state.setItems);
  const clearCart = useCartStore((state) => state.clearCart);
  const previousStatus = useRef(status);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!hydrated) return;

    if (status !== "authenticated" && previousStatus.current === "authenticated") {
      clearCart();
    }

    if (status === "authenticated") {
      if (timer.current) clearTimeout(timer.current);
      const wasAuthenticated = previousStatus.current === "authenticated";
      const snapshot = items;
      timer.current = setTimeout(() => {
        if (wasAuthenticated) {
          void saveCartAction(snapshot);
        } else {
          void syncCartAction(snapshot).then((result) => {
            if (result.success && result.data) setItems(result.data.items);
          });
        }
      }, 250);
    }

    previousStatus.current = status;
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [status, items, hydrated, setItems, clearCart]);

  return null;
}
