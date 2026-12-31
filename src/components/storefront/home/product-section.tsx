"use client";

import type { SortValue } from "@/constants";
import { useCatalogue } from "@/hooks/use-store";
import { sortProducts } from "@/lib/filter-products";
import { ProductGrid } from "../product-grid";
import { SectionHeading } from "../section-heading";

interface ProductSectionProps {
  title: string;
  text?: string;
  sort: SortValue;
  limit?: number;
}

export function ProductSection({ title, text, sort, limit = 8 }: ProductSectionProps) {
  const { products } = useCatalogue();
  if (!products.length) return null;
  return (
    <section className="container-page py-20 lg:py-28">
      <SectionHeading title={title} text={text} link={{ href: `/products?sort=${sort}`, label: "View all" }} />
      <ProductGrid products={sortProducts(products, sort).slice(0, limit)} />
    </section>
  );
}
