import { PRICE_RANGES, type SortValue } from "@/constants";
import type { Product } from "@/types";
import { getFromPrice, getStock } from "./products";

export interface ProductFilters {
  query: string;
  categoryIds: string[];
  priceRanges: string[];
  inStock: boolean;
  onSale: boolean;
  sort: SortValue;
}

export const DEFAULT_FILTERS: ProductFilters = {
  query: "",
  categoryIds: [],
  priceRanges: [],
  inStock: false,
  onSale: false,
  sort: "featured",
};

export function matchesQuery(product: Product, query: string): boolean {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const text = [
    product.name,
    product.brand,
    product.sku,
    product.description,
    ...product.specifications.map((spec) => spec.value),
  ]
    .join(" ")
    .toLowerCase();
  return words.every((word) => text.includes(word));
}

function matchesPrice(product: Product, ranges: string[]): boolean {
  if (!ranges.length) return true;
  const { current } = getFromPrice(product);
  return PRICE_RANGES.some((r) => ranges.includes(r.value) && current >= r.min && current < r.max);
}

const COMPARATORS: Record<SortValue, (a: Product, b: Product) => number> = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || b.unitsSold - a.unitsSold,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  bestselling: (a, b) => b.unitsSold - a.unitsSold,
  "price-asc": (a, b) => getFromPrice(a).current - getFromPrice(b).current,
  "price-desc": (a, b) => getFromPrice(b).current - getFromPrice(a).current,
  name: (a, b) => a.name.localeCompare(b.name),
};

export function sortProducts(products: Product[], sort: SortValue): Product[] {
  return [...products].sort(COMPARATORS[sort]);
}

export function filterProducts(products: Product[], filters: ProductFilters): Product[] {
  const matches = products.filter(
    (product) =>
      matchesQuery(product, filters.query) &&
      (!filters.categoryIds.length || filters.categoryIds.includes(product.categoryId)) &&
      matchesPrice(product, filters.priceRanges) &&
      (!filters.inStock || getStock(product) > 0) &&
      (!filters.onSale || product.salePrice !== null),
  );
  return sortProducts(matches, filters.sort);
}
