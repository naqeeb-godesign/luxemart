"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { QuantityStepper } from "@/components/shared/quantity-stepper";
import { SmartImage } from "@/components/shared/smart-image";
import { useFormatPrice, type CartItem } from "@/hooks/use-store";
import { maxQuantity, removeFromCart, setCartQuantity } from "@/services/shopping";

export function CartLineRow({ item, onNavigate }: { item: CartItem; onNavigate?: () => void }) {
  const format = useFormatPrice();
  const { product, variant, quantity, stock, price } = item;
  return (
    <li className="flex gap-4 border-b py-5 sm:gap-6">
      <Link href={`/products/${product.slug}`} onClick={onNavigate} className="shrink-0">
        <SmartImage src={product.images[0]} alt={product.name} width={112} height={134} className="aspect-5/6 w-22 object-cover sm:w-28" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link href={`/products/${product.slug}`} onClick={onNavigate} className="font-serif text-lg leading-snug hover:text-gold-deep">
              {product.name}
            </Link>
            {variant && <p className="mt-0.5 text-sm text-muted-foreground">{product.variantLabel}: {variant.name}</p>}
          </div>
          <button type="button" onClick={() => removeFromCart(product.id, item.variantId)} aria-label={`Remove ${product.name}`} className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center text-muted-foreground hover:text-charcoal">
            <X className="size-4" />
          </button>
        </div>
        {quantity > stock && (
          <p role="alert" className="mt-1 text-sm text-destructive">
            {stock ? `Only ${stock} left. Reduce the quantity to continue.` : "Sold out. Remove this to continue."}
          </p>
        )}
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <QuantityStepper value={quantity} max={maxQuantity(stock)} label={product.name} onChange={(next) => setCartQuantity(product.id, item.variantId, Math.min(next, Math.max(1, maxQuantity(stock))))} />
          <p className="pb-2.5 text-sm font-medium tabular-nums">{format(price * quantity)}</p>
        </div>
      </div>
    </li>
  );
}
