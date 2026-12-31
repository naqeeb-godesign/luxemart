"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useRef, useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { PRODUCTS_PER_PAGE, SORT_OPTIONS, type SortValue } from "@/constants";
import { useProductFilters } from "@/hooks/use-product-filters";
import { filterProducts } from "@/lib/filter-products";
import { plural } from "@/lib/format";
import type { Product } from "@/types";
import { ProductGrid } from "../product-grid";
import { FilterPanel } from "./filter-panel";

/** Remounted by key whenever the filters change, which starts paging from the top. */
function PagedGrid({ products }: { products: Product[] }) {
  const [visible, setVisible] = useState(PRODUCTS_PER_PAGE);
  const shown = Math.min(visible, products.length);
  return (
    <>
      <ProductGrid products={products.slice(0, shown)} className="lg:grid-cols-3" />
      <div className="mt-16 flex flex-col items-center gap-5">
        <p className="text-sm text-muted-foreground">Showing {shown} of {products.length}</p>
        {shown < products.length && <Button variant="outline" size="lg" onClick={() => setVisible(visible + PRODUCTS_PER_PAGE)}>Load more</Button>}
      </div>
    </>
  );
}

export function ProductListing({ products, showCategories = false }: { products: Product[]; showCategories?: boolean }) {
  const { filters, setFilters, clear, activeCount, signature } = useProductFilters();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const results = filterProducts(products, filters);
  const panel = <FilterPanel filters={filters} onChange={setFilters} showCategories={showCategories} />;

  function search(query: string) {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFilters({ query }), 250);
  }

  return (
    <div className="container-page grid gap-x-14 pt-8 pb-24 lg:grid-cols-[15rem_1fr]">
      <aside aria-label="Filters" className="max-lg:hidden">
        <div className="sticky top-36">
          <div className="flex h-11 items-center justify-between">
            <h2 className="font-medium">Filter</h2>
            {activeCount > 0 && <button type="button" onClick={clear} className="link-line text-sm">Clear all</button>}
          </div>
          {panel}
        </div>
      </aside>
      <div>
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <div className="flex h-11 min-w-52 flex-1 items-center gap-2 border-b border-input focus-within:border-charcoal">
            <Search className="size-4 text-muted-foreground" aria-hidden />
            <input key={filters.query ? "filled" : "empty"} type="search" defaultValue={filters.query} autoFocus={false} onChange={(e) => search(e.target.value)} aria-label="Search these products" placeholder="Search these products" className="w-full bg-transparent text-base outline-none placeholder:text-muted-foreground md:text-sm" />
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden"><SlidersHorizontal /> Filter{activeCount > 0 && ` (${activeCount})`}</Button>
            </SheetTrigger>
            <SheetContent className="w-full gap-0 overflow-y-auto p-6 sm:max-w-sm">
              <SheetTitle className="mb-4 font-serif text-2xl font-normal">Filter</SheetTitle>
              <SheetDescription className="sr-only">Narrow the products shown</SheetDescription>
              {panel}
              {activeCount > 0 && <Button variant="outline" onClick={clear}>Clear all</Button>}
            </SheetContent>
          </Sheet>
          <Select value={filters.sort} onValueChange={(sort) => setFilters({ sort: sort as SortValue })}>
            <SelectTrigger aria-label="Sort products" className="w-48"><SelectValue /></SelectTrigger>
            <SelectContent align="end">
              {SORT_OPTIONS.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <p role="status" className="mb-6 text-sm text-muted-foreground">{plural(results.length, "product")}{filters.query && ` for “${filters.query}”`}</p>
        {results.length ? (
          <PagedGrid key={signature} products={results} />
        ) : (
          <EmptyState icon={Search} title="Nothing matches just yet" text="Try removing a filter or searching for something broader." action={<Button onClick={clear}>Clear filters</Button>} />
        )}
      </div>
    </div>
  );
}
