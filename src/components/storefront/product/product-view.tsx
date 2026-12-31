"use client";

import Link from "next/link";
import { useEffect } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCatalogue, useFormatPrice, useSettings } from "@/hooks/use-store";
import { sortProducts } from "@/lib/filter-products";
import { plural } from "@/lib/format";
import { useReviewStore } from "@/stores";
import type { Product } from "@/types";
import { Breadcrumbs } from "../breadcrumbs";
import { ProductGrid } from "../product-grid";
import { SectionHeading } from "../section-heading";
import { ProductGallery } from "./gallery";
import { PurchasePanel } from "./purchase-panel";
import { ProductReviews } from "./reviews";
import { Stars } from "./stars";

function ProductDetails({ product }: { product: Product }) {
  const settings = useSettings();
  const format = useFormatPrice();
  const trigger = "font-serif text-lg font-normal hover:no-underline";
  return (
    <Accordion type="multiple" defaultValue={["specs"]} className="mt-8 border-t">
      {product.specifications.length > 0 && (
        <AccordionItem value="specs">
          <AccordionTrigger className={trigger}>Specifications</AccordionTrigger>
          <AccordionContent>
            <dl className="space-y-2.5">
              {[...product.specifications, { label: "Item number", value: product.sku }].map((spec) => (
                <div key={spec.label} className="flex justify-between gap-6">
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd className="text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </AccordionContent>
        </AccordionItem>
      )}
      <AccordionItem value="delivery">
        <AccordionTrigger className={trigger}>Payment and delivery</AccordionTrigger>
        <AccordionContent className="text-muted-foreground">
          Standard delivery is {format(settings.standardShippingRate)}, or free when you spend {format(settings.freeShippingThreshold)}. Express delivery is {format(settings.expressShippingRate)}. Pay by card, Apple Pay or Google Pay.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger className={trigger}>Returns</AccordionTrigger>
        <AccordionContent className="text-muted-foreground">
          Send unused items back within 30 days for a refund. For hygiene, perfume and beauty products must be unopened. <Link href="/returns" className="underline">Read the full policy</Link>.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export function ProductView({ slug }: { slug: string }) {
  const { products, categories, hydrated } = useCatalogue();
  const allReviews = useReviewStore((state) => state.items);
  const { storeName } = useSettings();
  const product = products.find((p) => p.slug === slug);
  const title = product && (product.seoTitle || product.name);

  // Server metadata only knows the built-in catalogue; this covers edits made in admin.
  useEffect(() => {
    if (title) document.title = `${title} | ${storeName}`;
  }, [title, storeName]);

  if (!product) {
    return hydrated ? (
      <EmptyState isPage className="py-32" title="This piece is no longer here" text="It may have sold out for good, or moved." action={<Button asChild><Link href="/products">Shop the collection</Link></Button>} />
    ) : (
      <div aria-busy="true" className="container-page grid gap-12 py-10 lg:grid-cols-[1.25fr_1fr]"><Skeleton className="aspect-5/6" /><Skeleton className="h-96" /></div>
    );
  }

  const category = categories.find((c) => c.id === product.categoryId);
  const reviews = allReviews.filter((r) => r.productId === product.id);
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1);
  const related = sortProducts(products.filter((p) => p.categoryId === product.categoryId && p.id !== product.id), "featured").slice(0, 4);

  return (
    <>
      <div className="grid gap-x-[clamp(2rem,5vw,6rem)] lg:container-page lg:grid-cols-[1.25fr_1fr] lg:pt-6">
        <ProductGallery images={product.images} name={product.name} />
        <div className="max-lg:container-page max-lg:pt-8">
          <div className="pb-20 lg:sticky lg:top-36 lg:max-w-md">
            <Breadcrumbs items={[{ label: "Shop", href: "/products" }, ...(category ? [{ label: category.name, href: `/categories/${category.slug}` }] : [])]} />
            <h1 className="display mt-5 text-4xl lg:text-5xl">{product.name}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{product.brand}</p>
            {reviews.length > 0 && (
              <a href="#reviews" className="mt-3 inline-flex items-center gap-2 py-1 text-sm hover:text-gold-deep"><Stars rating={average} /> {plural(reviews.length, "review")}</a>
            )}
            <p className="mt-5 mb-7 text-[17px] leading-relaxed whitespace-pre-line text-muted-foreground">{product.description}</p>
            <PurchasePanel key={product.id} product={product} />
            <ProductDetails product={product} />
          </div>
        </div>
      </div>
      <ProductReviews productId={product.id} reviews={reviews} />
      {related.length > 0 && (
        <section className="bg-ivory">
          <div className="container-page py-20">
            <SectionHeading title="You may also like" />
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  );
}
