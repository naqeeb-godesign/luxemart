"use client";

import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { useProductStore } from "@/stores";
import { ProductForm } from "./product-form";

export function EditProduct({ id }: { id: string }) {
  const product = useProductStore((state) => state.items.find((p) => p.id === id));
  if (!product) return <EmptyState isPage title="Product not found" text="It may have been deleted." action={<Button asChild><Link href="/admin/products">All products</Link></Button>} />;
  return <ProductForm key={product.id} product={product} />;
}
