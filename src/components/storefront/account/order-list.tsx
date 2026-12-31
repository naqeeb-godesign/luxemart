"use client";

import { OrderStatusBadge } from "@/components/shared/status-badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useFormatPrice } from "@/hooks/use-store";
import { formatDate, plural } from "@/lib/format";
import type { Order } from "@/types";
import { PlacedOrderSummary } from "../checkout/order-summary";

export function OrderList({ orders, openFirst }: { orders: Order[]; openFirst?: boolean }) {
  const format = useFormatPrice();
  return (
    <Accordion type="single" collapsible defaultValue={openFirst ? orders[0]?.id : undefined} className="border-t">
      {orders.map((order) => (
        <AccordionItem key={order.id} value={order.id} className="last:border-b">
          <AccordionTrigger className="items-center py-5 font-normal hover:no-underline">
            <span className="grid flex-1 grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 sm:grid-cols-[1fr_auto_7rem]">
              <span><span className="font-serif text-lg">{order.number}</span><span className="block text-muted-foreground">{formatDate(order.createdAt)}, {plural(order.items.length, "item")}</span></span>
              <OrderStatusBadge status={order.status} />
              <span className="tabular-nums sm:text-right">{format(order.total)}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-10"><PlacedOrderSummary order={order} /></AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
