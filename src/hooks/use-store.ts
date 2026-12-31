"use client";

import { useCallback, useMemo } from "react";
import { formatPrice } from "@/lib/format";
import { calculateTotals, getDiscountProblem, sumLines } from "@/lib/pricing";
import { getStock, getVariantPrice } from "@/lib/products";
import {
  useCartStore,
  useCategoryStore,
  useCustomerStore,
  useDiscountStore,
  useOrderStore,
  useProductStore,
  useSessionStore,
  useSettingsStore,
} from "@/stores";
import type { CartLine, Product, ProductVariant } from "@/types";

export const useSettings = () => useSettingsStore((state) => state.value);

export function useFormatPrice() {
  const currency = useSettingsStore((state) => state.value.currency);
  return useCallback((value: number) => formatPrice(value, currency), [currency]);
}

/** Categories and products that shoppers may see. */
export function useCatalogue() {
  const allProducts = useProductStore((state) => state.items);
  const allCategories = useCategoryStore((state) => state.items);
  const hydrated = useProductStore((state) => state.hydrated);
  return useMemo(() => {
    const categories = allCategories.filter((category) => category.status === "active");
    const visible = new Set(categories.map((category) => category.id));
    const products = allProducts.filter((p) => p.status === "active" && visible.has(p.categoryId));
    return { products, categories, hydrated };
  }, [allProducts, allCategories, hydrated]);
}

export interface CartItem extends CartLine {
  key: string;
  product: Product;
  variant: ProductVariant | null;
  price: number;
  stock: number;
}

export function useCart() {
  const cart = useCartStore((state) => state.value);
  const hydrated = useCartStore((state) => state.hydrated);
  const discounts = useDiscountStore((state) => state.items);
  const { products } = useCatalogue();
  const settings = useSettings();
  const format = useFormatPrice();

  return useMemo(() => {
    const items = cart.lines.flatMap((line): CartItem[] => {
      const product = products.find((p) => p.id === line.productId);
      const variant = product?.variants.find((v) => v.id === line.variantId) ?? null;
      if (!product || Boolean(product.variants.length) !== Boolean(variant)) return [];
      return [
        {
          ...line,
          key: `${line.productId}:${line.variantId ?? ""}`,
          product,
          variant,
          price: getVariantPrice(product, variant).current,
          stock: getStock(product, line.variantId),
        },
      ];
    });
    const discount = discounts.find((d) => d.code === cart.discountCode);
    const discountProblem = cart.discountCode ? getDiscountProblem(discount, sumLines(items), format) : null;
    const applied = discountProblem ? null : (discount ?? null);
    return {
      items,
      hydrated,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      hasStockProblem: items.some((item) => item.quantity > item.stock),
      discountCode: cart.discountCode,
      discountProblem,
      shippingMethod: cart.shippingMethod,
      totals: calculateTotals(items, applied, cart.shippingMethod, settings),
    };
  }, [cart, hydrated, discounts, products, settings, format]);
}

export function useCustomer() {
  const customerId = useSessionStore((state) => state.value.customerId);
  const customers = useCustomerStore((state) => state.items);
  const orders = useOrderStore((state) => state.items);
  const hydrated = useOrderStore((state) => state.hydrated);
  return useMemo(() => {
    const customer = customers.find((c) => c.id === customerId) ?? null;
    return {
      hydrated,
      customer,
      orders: customer ? orders.filter((order) => order.customerId === customer.id) : [],
    };
  }, [customerId, customers, orders, hydrated]);
}
