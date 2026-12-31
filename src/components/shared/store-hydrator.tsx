"use client";

import { useLayoutEffect } from "react";
import { storageKeyFromEvent } from "@/lib/storage/storage-service";
import { ALL_STORES } from "@/stores";

/** Loads saved demo data before first paint, and follows changes made in other tabs. */
export function StoreHydrator() {
  useLayoutEffect(() => {
    ALL_STORES.forEach((store) => store.getState().hydrate());
    const onStorage = (event: StorageEvent) => {
      const key = storageKeyFromEvent(event);
      ALL_STORES.find((store) => store.storageKey === key)?.getState().hydrate();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  return null;
}
