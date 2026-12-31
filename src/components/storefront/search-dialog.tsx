"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { SmartImage } from "@/components/shared/smart-image";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useCatalogue, useFormatPrice } from "@/hooks/use-store";
import { matchesQuery } from "@/lib/filter-products";
import { getFromPrice } from "@/lib/products";

const SUGGESTIONS = ["Pearl", "Amber", "Leather", "Gold", "Candle"];

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { products } = useCatalogue();
  const format = useFormatPrice();
  const router = useRouter();
  const matches = query.trim() ? products.filter((p) => matchesQuery(p, query)) : [];

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!query.trim()) return;
    setOpen(false);
    router.push(`/products?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="flex h-11 min-w-11 items-center justify-center gap-2.5 text-sm hover:text-gold-deep">
        <Search className="size-5" strokeWidth={1.4} />
        <span className="max-lg:sr-only">Search</span>
      </DialogTrigger>
      <DialogContent className="top-0 max-h-dvh translate-y-0 gap-0 overflow-y-auto p-6 sm:top-24 sm:max-h-[75dvh] sm:max-w-2xl sm:p-9">
        <DialogTitle className="sr-only">Search the store</DialogTitle>
        <DialogDescription className="sr-only">Type a product, material or scent.</DialogDescription>
        <form role="search" onSubmit={submit} className="mr-8 flex items-center gap-3 border-b border-charcoal">
          <Search className="size-5 shrink-0" strokeWidth={1.4} aria-hidden />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search the store"
            placeholder="What are you looking for?"
            className="w-full bg-transparent py-3 font-serif text-xl outline-none placeholder:text-muted-foreground"
          />
        </form>
        {!query.trim() && (
          <div className="mt-6 flex flex-wrap gap-2">
            {SUGGESTIONS.map((term) => (
              <button key={term} type="button" onClick={() => setQuery(term)} className="border border-input px-4 py-2 text-sm hover:border-charcoal">
                {term}
              </button>
            ))}
          </div>
        )}
        {query.trim() && !matches.length && (
          <p className="mt-6 text-muted-foreground">Nothing matches &ldquo;{query}&rdquo;. Try a material, a colour or a shorter word.</p>
        )}
        <ul className="mt-4">
          {matches.slice(0, 5).map((product) => (
            <li key={product.id} className="border-b last:border-0">
              <Link href={`/products/${product.slug}`} onClick={() => setOpen(false)} className="group flex items-center gap-4 py-3">
                <SmartImage src={product.images[0]} alt="" width={56} height={68} className="h-17 w-14 object-cover" />
                <span className="flex-1 font-serif text-lg group-hover:text-gold-deep">{product.name}</span>
                <span className="text-sm tabular-nums">{format(getFromPrice(product).current)}</span>
              </Link>
            </li>
          ))}
        </ul>
        {matches.length > 5 && (
          <button type="button" onClick={submit} className="link-line mt-5 self-start text-sm">See all {matches.length} results</button>
        )}
      </DialogContent>
    </Dialog>
  );
}
