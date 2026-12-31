"use client";

import Link from "next/link";
import { SmartImage } from "@/components/shared/smart-image";
import { useCatalogue } from "@/hooks/use-store";
import { cn } from "@/lib/utils";
import { SectionHeading } from "../section-heading";

/** Alternating wide and narrow tiles, repeating for however many categories exist. */
const SPANS = ["lg:col-span-5", "lg:col-span-3", "lg:col-span-4", "lg:col-span-4", "lg:col-span-5", "lg:col-span-3"];

export function CategoryShowcase() {
  const { categories } = useCatalogue();
  return (
    <section className="container-page py-20 lg:py-28">
      <SectionHeading title="Find your corner of the shop" link={{ href: "/products", label: "Shop everything" }} />
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-5">
        {categories.map((category, i) => (
          <li key={category.id} className={cn("rise-in", SPANS[i % SPANS.length])}>
            <Link href={`/categories/${category.slug}`} className="group relative block h-72 overflow-hidden bg-ivory sm:h-96 lg:h-[30rem]">
              <SmartImage src={category.image} alt="" fill sizes="(min-width: 1024px) 42vw, 50vw" className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-105" />
              <span className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 text-white lg:p-7">
                <span className="block font-serif text-xl lg:text-3xl">{category.name}</span>
                <span className="mt-2 max-w-xs text-sm text-white/80 max-lg:hidden lg:block">{category.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
