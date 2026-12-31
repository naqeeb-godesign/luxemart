import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductForm } from "@/components/admin/products/product-form";

export const metadata: Metadata = { title: "Add product" };

export default function Page() {
  return (
    <Suspense>
      <ProductForm />
    </Suspense>
  );
}
