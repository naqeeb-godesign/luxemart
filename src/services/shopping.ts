import { MAX_LINE_QUANTITY } from "@/constants";
import { getStock } from "@/lib/products";
import { useCartStore, useWishlistStore } from "@/stores";
import type { CartLine, Product } from "@/types";

const sameLine = (a: CartLine, productId: string, variantId: string | null) =>
  a.productId === productId && a.variantId === variantId;

export const maxQuantity = (stock: number) => Math.min(stock, MAX_LINE_QUANTITY);

/** Adds to the bag, up to the stock available. Returns how many were added. */
export function addToCart(product: Product, variantId: string | null, quantity: number): number {
  const { value, patch } = useCartStore.getState();
  const existing = value.lines.find((line) => sameLine(line, product.id, variantId));
  const held = existing?.quantity ?? 0;
  const next = Math.min(held + quantity, maxQuantity(getStock(product, variantId)));
  if (next <= held) return 0;
  const line = { productId: product.id, variantId, quantity: next };
  patch({
    lines: existing ? value.lines.map((l) => (l === existing ? line : l)) : [...value.lines, line],
  });
  return next - held;
}

export function setCartQuantity(productId: string, variantId: string | null, quantity: number) {
  const { value, patch } = useCartStore.getState();
  patch({
    lines: value.lines.map((line) => (sameLine(line, productId, variantId) ? { ...line, quantity } : line)),
  });
}

export function removeFromCart(productId: string, variantId: string | null) {
  const { value, patch } = useCartStore.getState();
  patch({ lines: value.lines.filter((line) => !sameLine(line, productId, variantId)) });
}

/** Returns true when the product is saved after the change. */
export function toggleWishlist(productId: string): boolean {
  const { value, patch } = useWishlistStore.getState();
  const saved = value.productIds.includes(productId);
  patch({
    productIds: saved ? value.productIds.filter((id) => id !== productId) : [...value.productIds, productId],
  });
  return !saved;
}
