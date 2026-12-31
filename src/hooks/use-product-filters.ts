"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { SORT_OPTIONS, type SortValue } from "@/constants";
import type { ProductFilters } from "@/lib/filter-products";

const readList = (value: string | null) => value?.split(",").filter(Boolean) ?? [];

/** Filters live in the address bar, so a filtered view can be shared or bookmarked. */
export function useProductFilters() {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const filters = useMemo<ProductFilters>(() => {
    const sort = params.get("sort");
    return {
      query: params.get("q") ?? "",
      categoryIds: readList(params.get("category")),
      priceRanges: readList(params.get("price")),
      inStock: params.get("stock") === "in",
      onSale: params.get("sale") === "yes",
      sort: SORT_OPTIONS.some((o) => o.value === sort) ? (sort as SortValue) : "featured",
    };
  }, [params]);

  const setFilters = useCallback(
    (changes: Partial<ProductFilters>) => {
      const next = { ...filters, ...changes };
      const entries: [string, string][] = [
        ["q", next.query],
        ["category", next.categoryIds.join(",")],
        ["price", next.priceRanges.join(",")],
        ["stock", next.inStock ? "in" : ""],
        ["sale", next.onSale ? "yes" : ""],
        ["sort", next.sort === "featured" ? "" : next.sort],
      ];
      const search = new URLSearchParams(entries.filter(([, value]) => value)).toString();
      router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false });
    },
    [filters, pathname, router],
  );

  const activeCount = filters.categoryIds.length + filters.priceRanges.length + Number(filters.inStock) + Number(filters.onSale);
  const clear = useCallback(
    () => setFilters({ query: "", categoryIds: [], priceRanges: [], inStock: false, onSale: false }),
    [setFilters],
  );
  return { filters, setFilters, clear, activeCount, signature: params.toString() };
}
