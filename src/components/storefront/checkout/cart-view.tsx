"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { SHIPPING_METHODS } from "@/constants";
import { useCart } from "@/hooks/use-store";
import { useCartStore } from "@/stores";
import { CartLineRow } from "../cart-line";
import { PageHeading, PageLoading } from "../page-heading";
import { DiscountForm } from "./discount-form";
import { ShippingOptions } from "./shipping-options";
import { Totals } from "./totals";

export function CartView() {
  const { items, hydrated, totals, discountCode, shippingMethod, hasStockProblem } = useCart();
  const patch = useCartStore((state) => state.patch);
  if (!hydrated) return <PageLoading />;
  if (!items.length) {
    return <EmptyState isPage className="py-32" icon={ShoppingBag} title="Your bag is empty" text="Have a look around. Something will catch your eye." action={<Button asChild size="lg"><Link href="/products">Shop the collection</Link></Button>} />;
  }
  return (
    <>
      <PageHeading title="Your bag" />
      <div className="container-page grid items-start gap-12 pb-24 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <ul className="border-t">{items.map((item) => <CartLineRow key={item.key} item={item} />)}</ul>
        <section aria-label="Order summary" className="space-y-6 bg-ivory p-6 sm:p-8 lg:sticky lg:top-36">
          <h2 className="font-serif text-2xl">Summary</h2>
          <div>
            <h3 className="mb-2 text-sm font-medium">Estimate delivery</h3>
            <ShippingOptions name="cart-shipping" value={shippingMethod} onChange={(method) => patch({ shippingMethod: method })} />
          </div>
          <DiscountForm />
          <Totals totals={totals} discountCode={discountCode} shippingLabel={SHIPPING_METHODS[shippingMethod].label} />
          {hasStockProblem ? (
            <Button size="lg" className="w-full" disabled>Fix your bag to continue</Button>
          ) : (
            <Button asChild size="lg" className="w-full"><Link href="/checkout">Go to checkout</Link></Button>
          )}
        </section>
      </div>
    </>
  );
}
