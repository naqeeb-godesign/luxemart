"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { useCatalogue } from "@/hooks/use-store";
import { useWishlistStore } from "@/stores";
import { PageHeading, PageLoading } from "../page-heading";
import { ProductGrid } from "../product-grid";

export function WishlistView() {
  const { value, hydrated } = useWishlistStore();
  const { products } = useCatalogue();
  const saved = products.filter((p) => value.productIds.includes(p.id));
  if (!hydrated) return <PageLoading />;
  if (!saved.length) return <EmptyState isPage className="py-32" icon={Heart} title="Your wishlist is empty" text="Tap the heart on anything you like and it will be kept here." action={<Button asChild size="lg"><Link href="/products">Find something lovely</Link></Button>} />;
  return (<><PageHeading title="Your wishlist" /><div className="container-page pb-24"><ProductGrid products={saved} /></div></>);
}
