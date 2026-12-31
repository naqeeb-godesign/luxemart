import { SEED_CATEGORIES } from "@/data/categories";
import { createSeedCustomers } from "@/data/customers";
import { createSeedDiscounts } from "@/data/discounts";
import { createSeedOrders } from "@/data/orders";
import { SEED_PRODUCTS } from "@/data/products";
import { SEED_REVIEWS } from "@/data/reviews";
import { DEFAULT_SETTINGS } from "@/data/settings";
import type { Cart, Category, Customer, Discount, Order, Product, Review, Sessions } from "@/types";
import { createCollectionStore, createDocumentStore } from "./create-stores";

export const useProductStore = createCollectionStore<Product>(
  "products",
  () => SEED_PRODUCTS,
  SEED_PRODUCTS,
);
export const useCategoryStore = createCollectionStore<Category>(
  "categories",
  () => SEED_CATEGORIES,
  SEED_CATEGORIES,
);
export const useReviewStore = createCollectionStore<Review>(
  "reviews",
  () => SEED_REVIEWS,
  SEED_REVIEWS,
);
// Dated relative to today, so these are only ever created in the browser.
export const useCustomerStore = createCollectionStore<Customer>("customers", createSeedCustomers);
export const useOrderStore = createCollectionStore<Order>("orders", createSeedOrders);
export const useDiscountStore = createCollectionStore<Discount>("discounts", createSeedDiscounts);

export const EMPTY_CART: Cart = { lines: [], discountCode: null, shippingMethod: "standard" };

export const useSettingsStore = createDocumentStore("settings", DEFAULT_SETTINGS);
export const useCartStore = createDocumentStore<Cart>("cart", EMPTY_CART);
export const useWishlistStore = createDocumentStore<{ productIds: string[] }>("wishlist", {
  productIds: [],
});
export const useSessionStore = createDocumentStore<Sessions>("session", {
  customerId: null,
  adminExpiresAt: null,
});

export const ALL_STORES = [
  useProductStore,
  useCategoryStore,
  useReviewStore,
  useCustomerStore,
  useOrderStore,
  useDiscountStore,
  useSettingsStore,
  useCartStore,
  useWishlistStore,
  useSessionStore,
];
