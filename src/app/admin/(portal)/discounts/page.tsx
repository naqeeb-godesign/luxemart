import type { Metadata } from "next";
import { Suspense } from "react";
import { DiscountsView } from "@/components/admin/discounts/discounts-view";

export const metadata: Metadata = { title: "Discounts" };

export default function Page() {
  return (
    <Suspense>
      <DiscountsView />
    </Suspense>
  );
}
