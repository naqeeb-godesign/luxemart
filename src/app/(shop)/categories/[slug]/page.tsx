import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryView } from "@/components/storefront/listing/listing-views";
import { ProductGridSkeleton } from "@/components/storefront/product-grid";
import { SEED_CATEGORIES } from "@/data/categories";

export const generateStaticParams = () => SEED_CATEGORIES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = SEED_CATEGORIES.find((c) => c.slug === slug);
  return category ? { title: category.name, description: category.description } : { title: "Shop" };
}

export default async function CategoryPage({ params }: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  return (
    <Suspense fallback={<div className="container-page py-24"><ProductGridSkeleton /></div>}>
      <CategoryView slug={slug} />
    </Suspense>
  );
}
