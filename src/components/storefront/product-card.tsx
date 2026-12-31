"use client";

import Link from "next/link";
import { SmartImage } from "@/components/shared/smart-image";
import { getFromPrice, getStock } from "@/lib/products";
import type { Product } from "@/types";
import { Price } from "./price";
import { WishlistButton } from "./wishlist-button";

function badgeFor(product: Product): string | null {
  if (getStock(product) === 0) return "Sold out";
  if (product.salePrice !== null) return `${Math.round((1 - product.salePrice / product.price) * 100)}% off`;
  return product.badge;
}

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const price = getFromPrice(product);
  const badge = badgeFor(product);
  const [first, second] = product.images;
  return (
    <article className="group relative">
      <div className="relative aspect-5/6 overflow-hidden bg-ivory">
        <SmartImage src={first} alt="" fill preload={priority} sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-1000 ease-luxe group-hover:scale-105" />
        {second && (
          <SmartImage src={second} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 max-lg:hidden" />
        )}
        {badge && <span className="absolute top-3 left-3 bg-white px-2.5 py-1 text-xs text-charcoal">{badge}</span>}
      </div>
      <div className="pt-4">
        <h3 className="font-serif text-lg leading-snug">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">{product.name}</Link>
        </h3>
        <Price price={price} from={price.varies} className="mt-1 text-sm opacity-80" />
      </div>
      <WishlistButton product={product} className="absolute top-1.5 right-1.5 text-charcoal [&_svg]:drop-shadow-[0_0_6px_rgb(255_255_255/0.9)]" />
    </article>
  );
}
