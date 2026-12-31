"use client";

import { SHIPPING_METHODS } from "@/constants";
import { useFormatPrice, useSettings } from "@/hooks/use-store";

export function DeliveryRates() {
  const settings = useSettings();
  const format = useFormatPrice();
  const rows = [
    { ...SHIPPING_METHODS.standard, cost: `${format(settings.standardShippingRate)}, free over ${format(settings.freeShippingThreshold)}` },
    { ...SHIPPING_METHODS.express, cost: format(settings.expressShippingRate) },
  ];
  return (
    <dl className="divide-y border-y text-charcoal">
      {rows.map((row) => (
        <div key={row.label} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4">
          <dt>{row.label}<span className="block text-sm text-muted-foreground">{row.estimate}</span></dt>
          <dd>{row.cost}</dd>
        </div>
      ))}
    </dl>
  );
}
