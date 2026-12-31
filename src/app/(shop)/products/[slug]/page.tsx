import type { Metadata } from "next";
import { ProductView } from "@/components/storefront/product/product-view";
import { SEED_PRODUCTS } from "@/data/products";

export const generateStaticParams = () => SEED_PRODUCTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = SEED_PRODUCTS.find((p) => p.slug === slug);
  return product ? { title: product.seoTitle, description: product.seoDescription } : { title: "Product" };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  return <ProductView slug={slug} />;
}
