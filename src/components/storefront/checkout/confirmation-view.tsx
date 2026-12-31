"use client";

import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { SHIPPING_METHODS } from "@/constants";
import { useOrderStore } from "@/stores";
import { PageLoading } from "../page-heading";
import { PlacedOrderSummary } from "./order-summary";

export function ConfirmationView({ id }: { id: string }) {
  const { items, hydrated } = useOrderStore();
  const order = items.find((o) => o.id === id);
  if (!hydrated) return <PageLoading />;
  if (!order) return <EmptyState isPage className="py-32" title="We can't find that order" text="Demo orders are kept in the browser that placed them." action={<Button asChild><Link href="/orders">Look up an order</Link></Button>} />;
  return (
    <div className="container-page max-w-5xl py-16 lg:py-24">
      <div className="mb-14 text-center">
        <h1 className="display text-5xl lg:text-6xl">Thank you, {order.contact.firstName}</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-muted-foreground">Order {order.number} is confirmed. Expect it in {SHIPPING_METHODS[order.shippingMethod].estimate.split(",")[0].toLowerCase().replace("next working day", "one working day")}.</p>
        <p className="mt-2 text-sm text-muted-foreground">As this is a demo, no email is sent and nothing will be delivered.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg"><Link href="/products">Keep shopping</Link></Button>
          <Button asChild size="lg" variant="outline"><Link href="/orders">Your orders</Link></Button>
        </div>
      </div>
      <PlacedOrderSummary order={order} />
    </div>
  );
}
