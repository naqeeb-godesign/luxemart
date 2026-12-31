"use client";

import { SHIPPING_METHODS } from "@/constants";
import { useCart, useFormatPrice, useSettings } from "@/hooks/use-store";
import { getShippingCost } from "@/lib/pricing";
import type { ShippingMethod } from "@/types";

const METHODS = Object.keys(SHIPPING_METHODS) as ShippingMethod[];

export function ShippingOptions({ value, onChange, name }: { value: ShippingMethod; onChange: (method: ShippingMethod) => void; name: string }) {
  const { totals } = useCart();
  const settings = useSettings();
  const format = useFormatPrice();
  return (
    <div className="divide-y border bg-white">
      {METHODS.map((method) => {
        const cost = getShippingCost(method, totals.subtotal - totals.discount, settings);
        return (
          <label key={method} className="flex min-h-16 cursor-pointer items-center gap-4 px-4 py-3 text-sm has-checked:bg-muted has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
            <input type="radio" name={name} value={method} checked={value === method} onChange={() => onChange(method)} className="size-4 accent-charcoal" />
            <span className="flex-1">{SHIPPING_METHODS[method].label}<span className="block text-muted-foreground">{SHIPPING_METHODS[method].estimate}</span></span>
            <span className="tabular-nums">{cost ? format(cost) : "Free"}</span>
          </label>
        );
      })}
    </div>
  );
}
