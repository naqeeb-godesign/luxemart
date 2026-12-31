"use client";

import { Printer } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/shared/status-badge";
import { Totals } from "@/components/storefront/checkout/totals";
import { Button } from "@/components/ui/button";
import { PAYMENT_METHOD_LABELS, SHIPPING_METHODS } from "@/constants";
import { useFormatPrice, useSettings } from "@/hooks/use-store";
import { addressLines, formatDateTime, fullName } from "@/lib/format";
import { useCustomerStore, useOrderStore } from "@/stores";
import { AdminPageHeader, Panel } from "../admin-page";
import { Thumb } from "../thumb";
import { OrderNotes, OrderProgress } from "./order-controls";

export function OrderDetail({ id }: { id: string }) {
  const order = useOrderStore((state) => state.items.find((o) => o.id === id));
  const customerExists = useCustomerStore((state) => state.items.some((c) => c.id === order?.customerId));
  const format = useFormatPrice();
  const settings = useSettings();
  if (!order) return <EmptyState isPage title="Order not found" action={<Button asChild><Link href="/admin/orders">All orders</Link></Button>} />;
  return (
    <>
      <div className="mb-8 hidden justify-between text-sm print:flex"><p className="font-serif text-2xl">{settings.storeName}</p><p className="text-right">{settings.address}<br />{settings.email}</p></div>
      <AdminPageHeader
        title={`Order ${order.number}`}
        parent={{ label: "Orders", href: "/admin/orders" }}
        detail={<div className="flex flex-wrap items-center gap-2.5"><span>{formatDateTime(order.createdAt)}</span><OrderStatusBadge status={order.status} /><PaymentStatusBadge status={order.paymentStatus} /></div>}
        actions={<Button variant="outline" onClick={() => window.print()}><Printer /> Print order</Button>}
      />
      <div className="grid items-start gap-5 xl:grid-cols-[2fr_1fr] print:block print:space-y-4">
        <div className="space-y-5">
          <Panel title="Items">
            <ul className="divide-y">
              {order.items.map((item) => (
                <li key={`${item.productId}${item.variantId}`} className="flex items-center gap-4 py-3.5 text-sm first:pt-0">
                  <Thumb src={item.image} />
                  <span className="flex-1"><span className="font-medium">{item.name}</span><span className="block text-muted-foreground">{item.variantName && `${item.variantName}, `}{item.sku}</span></span>
                  <span className="text-right tabular-nums">{format(item.price * item.quantity)}<span className="block text-muted-foreground">{item.quantity} x {format(item.price)}</span></span>
                </li>
              ))}
            </ul>
            <div className="mt-4 ml-auto max-w-sm border-t pt-5"><Totals totals={order} discountCode={order.discountCode} shippingLabel={SHIPPING_METHODS[order.shippingMethod].label} /></div>
          </Panel>
          <OrderNotes order={order} />
        </div>
        <div className="space-y-5">
          <OrderProgress key={order.id} order={order} />
          <Panel title="Customer">
            <address className="space-y-1 text-sm not-italic">
              <p>{customerExists ? <Link href={`/admin/customers/${order.customerId}`} className="font-medium underline-offset-4 hover:underline">{fullName(order.contact)}</Link> : fullName(order.contact)}</p>
              <p className="break-all">{order.contact.email}</p><p>{order.contact.phone}</p>
            </address>
          </Panel>
          <Panel title="Delivery and payment">
            <div className="space-y-4 text-sm">
              <address className="not-italic">{addressLines(order.address).map((line) => <span key={line} className="block">{line}</span>)}</address>
              <p>{SHIPPING_METHODS[order.shippingMethod].label}{order.trackingNumber && <span className="block text-muted-foreground">Tracking {order.trackingNumber}</span>}</p>
              <p>{PAYMENT_METHOD_LABELS[order.paymentMethod]} <span className="text-muted-foreground">(demo)</span></p>
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
