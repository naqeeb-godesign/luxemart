"use client";

import Link from "next/link";
import { SmartImage } from "@/components/shared/smart-image";
import { Button } from "@/components/ui/button";
import { useCatalogue } from "@/hooks/use-store";
import { sortProducts } from "@/lib/filter-products";
import { ProductCard } from "../product-card";
import { ProductGrid } from "../product-grid";
import { SectionHeading } from "../section-heading";

function useCollection(categoryId: string, limit: number) {
  const { products, categories } = useCatalogue();
  const category = categories.find((c) => c.id === categoryId);
  const items = sortProducts(products.filter((p) => p.categoryId === categoryId), "featured").slice(0, limit);
  return category && items.length ? { category, items } : null;
}

export function JewelleryCollection() {
  const collection = useCollection("cat-jewellery", 4);
  if (!collection) return null;
  const { category, items } = collection;
  return (
    <section className="bg-ivory">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-112 lg:min-h-0">
          <SmartImage src="/images/editorial/jewellery-neck.jpg" alt="Two fine gold necklaces worn with an open white shirt" fill sizes="(min-width: 1024px) 50vw, 100vw" quality={85} className="object-cover" />
        </div>
        <div className="px-[clamp(1.25rem,4vw,4rem)] py-16 lg:py-24">
          <h2 className="display text-4xl lg:text-5xl">Gold that goes <em>with everything</em></h2>
          <p className="mt-5 mb-10 max-w-md text-muted-foreground">Pearls, polished hoops and stones with real fire. Made to be put on once and forgotten about, until someone asks.</p>
          <ProductGrid products={items} className="lg:grid-cols-2" />
          <Button asChild className="mt-12" size="lg"><Link href={`/categories/${category.slug}`}>All {category.name.toLowerCase()}</Link></Button>
        </div>
      </div>
    </section>
  );
}

export function PerfumeCollection() {
  const collection = useCollection("cat-perfumes", 8);
  if (!collection) return null;
  const { category, items } = collection;
  return (
    <section className="overflow-hidden bg-charcoal py-20 text-ivory lg:py-28">
      <div className="container-page">
        <SectionHeading title="The perfume cabinet" text="Eau de parfum in full-size bottles, blended to change slowly over the day." link={{ href: `/categories/${category.slug}`, label: "Open the cabinet" }} />
      </div>
      <ul tabIndex={0} aria-label="Perfumes, scrolls sideways" className="flex snap-x scroll-px-[clamp(1.25rem,4vw,4rem)] gap-4 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-6 [scrollbar-color:var(--gold)_transparent] [scrollbar-width:thin] lg:gap-6">
        {items.map((product) => (
          <li key={product.id} className="w-[62vw] max-w-80 shrink-0 snap-start sm:w-80"><ProductCard product={product} /></li>
        ))}
      </ul>
    </section>
  );
}
