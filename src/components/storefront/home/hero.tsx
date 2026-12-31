"use client";

import Link from "next/link";
import { SmartImage } from "@/components/shared/smart-image";
import { Button } from "@/components/ui/button";
import { useCatalogue } from "@/hooks/use-store";
import { getFromPrice } from "@/lib/products";
import { Price } from "../price";

export function Hero() {
  const { products } = useCatalogue();
  const highlight = products.find((p) => p.featured && p.badge === "Limited") ?? products[0];
  return (
    <section className="relative isolate overflow-hidden bg-[#0b0807] text-ivory">
      <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[58%]">
        <SmartImage src="/images/editorial/model-gold.jpg" alt="" fill preload sizes="(min-width: 1024px) 58vw, 100vw" quality={85} className="object-cover object-[60%_25%]" />
        <div className="absolute -inset-px bg-linear-to-t from-[#0b0807] via-[#0b0807]/50 to-transparent lg:bg-linear-to-r lg:from-[#0b0807] lg:via-[#0b0807]/20" />
      </div>
      <div className="container-page flex min-h-[min(46rem,86dvh)] flex-col justify-end pt-72 pb-14 lg:justify-center lg:py-24">
        <h1 className="display max-w-3xl text-[clamp(3.1rem,8vw,7.25rem)] leading-[0.98]">
          Worn close, <em className="block text-gold">kept forever.</em>
        </h1>
        <p className="mt-7 max-w-md text-lg text-ivory/75">
          Fine jewellery, full-size perfume and considered watches, sent to your door anywhere in the UK.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="gold"><Link href="/categories/jewellery">Shop jewellery</Link></Button>
          <Button asChild size="lg" variant="ghost" className="border border-ivory/35 hover:bg-ivory"><Link href="/products?sort=newest">See what&rsquo;s new</Link></Button>
        </div>
      </div>
      {highlight && (
        <Link href={`/products/${highlight.slug}`} className="group absolute right-[clamp(1.25rem,4vw,4rem)] bottom-10 flex items-center gap-4 bg-ivory p-3 pr-7 text-charcoal max-xl:hidden">
          <SmartImage src={highlight.images[0]} alt="" width={72} height={86} className="h-21.5 w-18 object-cover" />
          <span>
            <span className="block font-serif text-lg group-hover:text-gold-deep">{highlight.name}</span>
            <Price price={getFromPrice(highlight)} from={getFromPrice(highlight).varies} className="mt-0.5 text-sm" />
          </span>
        </Link>
      )}
    </section>
  );
}
