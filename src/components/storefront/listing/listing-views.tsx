"use client";

import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { SmartImage } from "@/components/shared/smart-image";
import { Button } from "@/components/ui/button";
import { useCatalogue } from "@/hooks/use-store";
import { Breadcrumbs } from "../breadcrumbs";
import { ProductGridSkeleton } from "../product-grid";
import { ProductListing } from "./product-listing";

export function AllProductsView() {
  const { products } = useCatalogue();
  return (
    <>
      <div className="container-page pt-10 pb-4 lg:pt-16">
        <h1 className="display text-5xl lg:text-7xl">The collection</h1>
      </div>
      <ProductListing products={products} showCategories />
    </>
  );
}

export function CategoryView({ slug }: { slug: string }) {
  const { products, categories, hydrated } = useCatalogue();
  const category = categories.find((c) => c.slug === slug);
  if (!category) {
    return hydrated ? (
      <EmptyState isPage className="py-32" title="We can't find that category" text="It may have been renamed or removed." action={<Button asChild><Link href="/products">Shop everything</Link></Button>} />
    ) : (
      <div className="container-page py-24"><ProductGridSkeleton /></div>
    );
  }
  return (
    <>
      <div className="grid bg-ivory lg:grid-cols-2">
        <div className="flex flex-col justify-end px-[clamp(1.25rem,4vw,4rem)] py-10 lg:py-16">
          <Breadcrumbs items={[{ label: "Shop", href: "/products" }, { label: category.name }]} />
          <h1 className="display mt-8 text-5xl lg:mt-24 lg:text-7xl">{category.name}</h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">{category.description}</p>
        </div>
        <div className="relative h-72 lg:h-auto lg:min-h-112">
          <SmartImage src={category.image} alt="" fill preload sizes="(min-width: 1024px) 50vw, 100vw" quality={85} className="object-cover object-[50%_35%]" />
        </div>
      </div>
      <ProductListing products={products.filter((p) => p.categoryId === category.id)} />
    </>
  );
}
