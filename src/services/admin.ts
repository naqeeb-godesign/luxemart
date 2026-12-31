import { ADMIN_SESSION_HOURS, DEMO_ADMIN } from "@/constants";
import { createId, delay, slugify } from "@/lib/utils";
import { ALL_STORES, useProductStore, useSessionStore } from "@/stores";
import type { Product } from "@/types";

export async function signInAdmin(email: string, password: string): Promise<void> {
  await delay(600);
  if (email.trim().toLowerCase() !== DEMO_ADMIN.email || password !== DEMO_ADMIN.password) {
    throw new Error("That email and password don't match. Check the demo details below.");
  }
  const adminExpiresAt = new Date(Date.now() + ADMIN_SESSION_HOURS * 3_600_000).toISOString();
  useSessionStore.getState().patch({ adminExpiresAt });
}

export const signOutAdmin = () => useSessionStore.getState().patch({ adminExpiresAt: null });

/** Restores every demo record, keeping the administrator signed in. */
export function resetDemoData() {
  const { adminExpiresAt } = useSessionStore.getState().value;
  ALL_STORES.forEach((store) => store.getState().reset());
  useSessionStore.getState().patch({ adminExpiresAt });
}

/** Adds a number to the end until the value is unused. */
export function makeUnique(base: string, taken: string[], separator = "-"): string {
  if (!taken.includes(base)) return base;
  let n = 2;
  while (taken.includes(`${base}${separator}${n}`)) n += 1;
  return `${base}${separator}${n}`;
}

export function duplicateProduct(product: Product): Product {
  const { items, add } = useProductStore.getState();
  const name = `${product.name} (copy)`;
  const sku = makeUnique(`${product.sku}-COPY`, items.map((p) => p.sku));
  const copy: Product = {
    ...product,
    id: createId("prod"),
    name,
    slug: makeUnique(slugify(name), items.map((p) => p.slug)),
    sku,
    variants: product.variants.map((v, i) => ({ ...v, id: createId("var"), sku: `${sku}-${i + 1}` })),
    status: "draft",
    unitsSold: 0,
    createdAt: new Date().toISOString(),
  };
  add(copy);
  return copy;
}

export const isAdminSessionActive = (expiresAt: string | null) =>
  expiresAt !== null && new Date(expiresAt).getTime() > Date.now();
