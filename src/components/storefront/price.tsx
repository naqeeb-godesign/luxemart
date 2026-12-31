"use client";

import { useFormatPrice } from "@/hooks/use-store";
import type { PriceView } from "@/lib/products";
import { cn } from "@/lib/utils";

export function Price({ price, from, className }: { price: PriceView; from?: boolean; className?: string }) {
  const format = useFormatPrice();
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2 tabular-nums", className)}>
      <span>
        {price.original !== null && <span className="sr-only">Sale price </span>}
        {from && "From "}
        {format(price.current)}
      </span>
      {price.original !== null && (
        <s className="opacity-60"><span className="sr-only">Was </span>{format(price.original)}</s>
      )}
    </p>
  );
}
