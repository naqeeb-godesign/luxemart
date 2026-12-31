"use client";

import { Heart } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { toggleWishlist } from "@/services/shopping";
import { useWishlistStore } from "@/stores";
import type { Product } from "@/types";

export function WishlistButton({ product, className, showLabel }: { product: Product; className?: string; showLabel?: boolean }) {
  const saved = useWishlistStore((state) => state.value.productIds.includes(product.id));
  const label = saved ? "Saved to wishlist" : "Add to wishlist";
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={showLabel ? undefined : `Save ${product.name} to wishlist`}
      onClick={() => toast(toggleWishlist(product.id) ? `${product.name} saved to your wishlist` : `${product.name} removed from your wishlist`)}
      className={cn("inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-sm transition-colors hover:text-gold-deep", className)}
    >
      <Heart className={cn("size-4.5", saved && "fill-gold text-gold-deep")} strokeWidth={1.4} />
      {showLabel && label}
    </button>
  );
}
