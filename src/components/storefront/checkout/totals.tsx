"use client";

import { useFormatPrice, useSettings } from "@/hooks/use-store";
import type { OrderTotals } from "@/types";

interface TotalsProps {
  totals: OrderTotals;
  discountCode?: string | null;
  shippingLabel?: string;
}

export function Totals({ totals, discountCode, shippingLabel = "Delivery" }: TotalsProps) {
  const format = useFormatPrice();
  const { pricesIncludeTax } = useSettings();
  const row = "flex justify-between gap-4";
  return (
    <dl className="space-y-2.5 text-sm tabular-nums">
      <div className={row}><dt>Subtotal</dt><dd>{format(totals.subtotal)}</dd></div>
      {totals.discount > 0 && <div className={row}><dt>Discount{discountCode && ` (${discountCode})`}</dt><dd>&minus;{format(totals.discount)}</dd></div>}
      <div className={row}><dt>{shippingLabel}</dt><dd>{totals.shipping ? format(totals.shipping) : "Free"}</dd></div>
      <div className={`${row} text-muted-foreground`}><dt>{pricesIncludeTax ? "Includes VAT of" : "VAT"}</dt><dd>{format(totals.vat)}</dd></div>
      <div className={`${row} border-t pt-4 text-lg font-medium`}><dt>Total</dt><dd>{format(totals.total)}</dd></div>
    </dl>
  );
}
