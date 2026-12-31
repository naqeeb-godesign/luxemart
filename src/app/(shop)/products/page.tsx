import type { Metadata } from "next";
import { Suspense } from "react";
import { AllProductsView } from "@/components/storefront/listing/listing-views";
import { ProductGridSkeleton } from "@/components/storefront/product-grid";

export const metadata: Metadata = { title: "Shop all" };

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container-page py-24"><ProductGridSkeleton /></div>}>
      <AllProductsView />
    </Suspense>
  );
}
