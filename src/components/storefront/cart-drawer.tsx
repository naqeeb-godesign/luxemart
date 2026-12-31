"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useCartDrawer } from "@/hooks/use-cart-drawer";
import { useCart, useFormatPrice, useSettings } from "@/hooks/use-store";
import { CartLineRow } from "./cart-line";

export function CartDrawer() {
  const { open, setOpen } = useCartDrawer();
  const { items, count, totals } = useCart();
  const { freeShippingThreshold } = useSettings();
  const format = useFormatPrice();
  const close = () => setOpen(false);
  const remaining = freeShippingThreshold - (totals.subtotal - totals.discount);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="w-full gap-0 sm:max-w-md">
        <div className="border-b px-6 py-5">
          <SheetTitle className="font-serif text-2xl font-normal">Your bag{count > 0 && ` (${count})`}</SheetTitle>
          <SheetDescription className="mt-1">
            {!items.length ? "Nothing here yet." : remaining > 0 ? `Spend ${format(remaining)} more for free standard delivery.` : "Your order qualifies for free standard delivery."}
          </SheetDescription>
        </div>
        {items.length ? (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {items.map((item) => <CartLineRow key={item.key} item={item} onNavigate={close} />)}
            </ul>
            <div className="border-t px-6 py-5">
              <div className="flex justify-between text-lg">
                <span>Subtotal</span>
                <span className="tabular-nums">{format(totals.subtotal)}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Delivery and discounts are worked out at checkout.</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Button asChild variant="outline"><Link href="/cart" onClick={close}>View bag</Link></Button>
                <Button asChild><Link href="/checkout" onClick={close}>Checkout</Link></Button>
              </div>
            </div>
          </>
        ) : (
          <EmptyState icon={ShoppingBag} title="Your bag is empty" text="Pieces you add will wait for you here." action={<Button asChild><Link href="/products" onClick={close}>Start browsing</Link></Button>} />
        )}
      </SheetContent>
    </Sheet>
  );
}
