import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating.toFixed(1).replace(".0", "")} out of 5`} className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={cn("size-3.5", n <= Math.round(rating) ? "fill-gold text-gold" : "text-input")} strokeWidth={1.4} />
      ))}
    </span>
  );
}
