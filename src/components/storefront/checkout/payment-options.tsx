"use client";

import { CreditCard } from "lucide-react";
import { PAYMENT_METHOD_LABELS } from "@/constants";
import type { PaymentMethod } from "@/types";

const METHODS = Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[];

function Mark({ method }: { method: PaymentMethod }) {
  if (method === "card") return <CreditCard className="size-5" strokeWidth={1.4} aria-hidden />;
  return <span aria-hidden className="border px-2 py-0.5 text-xs font-medium">{method === "apple-pay" ? "Apple Pay" : "G Pay"}</span>;
}

export function PaymentOptions({ value, onChange }: { value: PaymentMethod; onChange: (method: PaymentMethod) => void }) {
  return (
    <div>
      <div className="divide-y border">
        {METHODS.map((method) => (
          <label key={method} className="flex min-h-14 cursor-pointer items-center gap-4 px-4 text-sm has-checked:bg-muted has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
            <input type="radio" name="payment" value={method} checked={value === method} onChange={() => onChange(method)} className="size-4 accent-charcoal" />
            <span className="flex-1">{PAYMENT_METHOD_LABELS[method]}</span>
            <Mark method={method} />
          </label>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">This is a demo store. No payment is taken and we never ask for card details.</p>
    </div>
  );
}
