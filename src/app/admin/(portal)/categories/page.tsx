import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoriesView } from "@/components/admin/categories/categories-view";

export const metadata: Metadata = { title: "Categories" };

export default function Page() {
  return (
    <Suspense>
      <CategoriesView />
    </Suspense>
  );
}
