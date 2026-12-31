"use client";

import { SmartImage } from "@/components/shared/smart-image";
import { PAYMENT_METHOD_LABELS, SHIPPING_METHODS } from "@/constants";
import { useFormatPrice } from "@/hooks/use-store";
import { addressLines, fullName } from "@/lib/format";
import type { Order } from "@/types";
import { Totals } from "./totals";

/** Everything about a placed order, as it was when it was placed. */
export function PlacedOrderSummary({ order }: { order: Order }) {
  const format = useFormatPrice();
  return (
    <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
      <ul className="divide-y border-y">
        {order.items.map((item) => (
          <li key={`${item.productId}${item.variantId}`} className="flex items-center gap-4 py-4 text-sm">
            <SmartImage src={item.image} alt="" width={64} height={77} className="h-19 w-16 object-cover" />
            <span className="flex-1"><span className="font-serif text-lg">{item.name}</span><span className="block text-muted-foreground">{item.variantName && `${item.variantName}, `}qty {item.quantity}</span></span>
            <span className="tabular-nums">{format(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <div className="space-y-6 text-sm">
        <Totals totals={order} discountCode={order.discountCode} shippingLabel={SHIPPING_METHODS[order.shippingMethod].label} />
        <div>
          <h3 className="font-medium">Delivering to</h3>
          <address className="mt-1 text-muted-foreground not-italic">{fullName(order.contact)}<br />{addressLines(order.address).join(", ")}</address>
        </div>
        <p><span className="font-medium">Payment</span><span className="mt-1 block text-muted-foreground">{PAYMENT_METHOD_LABELS[order.paymentMethod]}</span></p>
        {order.trackingNumber && <p><span className="font-medium">Tracking number</span><span className="mt-1 block text-muted-foreground">{order.trackingNumber}</span></p>}
      </div>
    </div>
  );
}
