"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuantityStepperProps {
  value: number;
  max: number;
  onChange: (value: number) => void;
  label: string;
  className?: string;
}

export function QuantityStepper({ value, max, onChange, label, className }: QuantityStepperProps) {
  const button = "grid size-11 place-items-center transition-colors hover:bg-ivory disabled:opacity-30";
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className={cn("inline-flex items-center border border-input", className)}>
      <button type="button" className={button} disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label="Reduce quantity">
        <Minus className="size-3.5" />
      </button>
      <output className="w-8 text-center text-sm tabular-nums" aria-live="polite">{value}</output>
      <button type="button" className={button} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label="Increase quantity">
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}
