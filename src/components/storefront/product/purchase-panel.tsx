"use client";

import { ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { QuantityStepper } from "@/components/shared/quantity-stepper";
import { Button } from "@/components/ui/button";
import { useCartDrawer } from "@/hooks/use-cart-drawer";
import { useSettings } from "@/hooks/use-store";
import { getStock, getStockLevel, getVariantPrice } from "@/lib/products";
import { cn } from "@/lib/utils";
import { addToCart, maxQuantity } from "@/services/shopping";
import type { Product } from "@/types";
import { Price } from "../price";
import { WishlistButton } from "../wishlist-button";

export function PurchasePanel({ product }: { product: Product }) {
  const [chosenId, setChosenId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const { lowStockThreshold } = useSettings();
  const openCart = useCartDrawer((state) => state.setOpen);
  const router = useRouter();

  const variant = product.variants.find((v) => v.id === chosenId) ?? product.variants.find((v) => v.stock > 0) ?? product.variants[0] ?? null;
  const stock = getStock(product, variant?.id);
  const level = getStockLevel(stock, lowStockThreshold);
  const max = maxQuantity(stock);
  const amount = Math.min(quantity, Math.max(1, max));

  function add(): boolean {
    const added = addToCart(product, variant?.id ?? null, amount);
    if (!added) toast.error("You already have all the available stock in your bag");
    return added > 0;
  }

  return (
    <div>
      <Price price={getVariantPrice(product, variant)} className="text-xl" />
      {product.variants.length > 0 && (
        <fieldset className="mt-8">
          <legend className="text-sm font-medium">{product.variantLabel}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <label key={v.id} className={cn("relative grid min-h-11 min-w-14 cursor-pointer place-items-center border border-input px-4 text-sm transition-colors hover:border-charcoal has-checked:border-charcoal has-checked:bg-charcoal has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-ring/50", v.stock === 0 && "line-through opacity-50")}>
                <input type="radio" name="variant" value={v.id} checked={v.id === variant?.id} onChange={() => setChosenId(v.id)} className="sr-only" />
                {v.name}
                {v.stock === 0 && <span className="sr-only"> (sold out)</span>}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <p role="status" className="mt-6 flex items-center gap-2 text-sm">
        <span aria-hidden className={cn("size-2 rounded-full", { out: "bg-destructive", low: "bg-gold", in: "bg-[#4a7d57]" }[level])} />
        {level === "out" ? "Sold out" : level === "low" ? `Only ${stock} left` : "In stock, ready to send"}
      </p>
      <div className="mt-5 flex gap-3">
        <QuantityStepper value={amount} max={max} onChange={setQuantity} label={product.name} className="h-13" />
        <Button size="lg" className="flex-1" disabled={level === "out"} onClick={() => add() && openCart(true)}>
          <ShoppingBag /> {level === "out" ? "Sold out" : "Add to bag"}
        </Button>
      </div>
      <Button size="lg" variant="outline" className="mt-3 w-full" disabled={level === "out"} onClick={() => { add(); router.push("/checkout"); }}>
        Buy now
      </Button>
      <WishlistButton product={product} showLabel className="mt-2" />
    </div>
  );
}
