import type { Product, ProductVariant } from "@/types";

export const PLACEHOLDER_IMAGE = "/images/editorial/silk-ivory.jpg";

export function getStock(product: Product, variantId?: string | null): number {
  if (!product.variants.length) return product.stock;
  if (variantId) return product.variants.find((v) => v.id === variantId)?.stock ?? 0;
  return product.variants.reduce((sum, variant) => sum + variant.stock, 0);
}

export interface PriceView {
  current: number;
  /** The price before the sale, or null when not on sale. */
  original: number | null;
}

export function getVariantPrice(product: Product, variant?: ProductVariant | null): PriceView {
  const adjustment = variant?.priceAdjustment ?? 0;
  const regular = product.price + adjustment;
  return product.salePrice === null
    ? { current: regular, original: null }
    : { current: product.salePrice + adjustment, original: regular };
}

/** The lowest price across variants, used on cards and for sorting. */
export function getFromPrice(product: Product): PriceView & { varies: boolean } {
  const adjustments = product.variants.map((v) => v.priceAdjustment);
  const lowest = adjustments.length ? Math.min(...adjustments) : 0;
  const varies = new Set(adjustments).size > 1;
  const cheapest = product.variants.find((v) => v.priceAdjustment === lowest) ?? null;
  return { ...getVariantPrice(product, cheapest), varies };
}

export type StockLevel = "out" | "low" | "in";

export function getStockLevel(stock: number, threshold: number): StockLevel {
  if (stock <= 0) return "out";
  return stock <= threshold ? "low" : "in";
}

/** Applies a stock change to the product, or to one of its variants. */
export function withStockChange(product: Product, variantId: string | null, change: number): Partial<Product> {
  if (!variantId) return { stock: Math.max(0, product.stock + change) };
  return {
    variants: product.variants.map((v) =>
      v.id === variantId ? { ...v, stock: Math.max(0, v.stock + change) } : v,
    ),
  };
}
