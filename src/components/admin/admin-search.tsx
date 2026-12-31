"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { fullName } from "@/lib/format";
import { matchesQuery } from "@/lib/filter-products";
import { useCustomerStore, useOrderStore, useProductStore } from "@/stores";

interface Result {
  id: string;
  title: string;
  detail: string;
  href: string;
}

function useAdminSearch(query: string) {
  const products = useProductStore((state) => state.items);
  const orders = useOrderStore((state) => state.items);
  const customers = useCustomerStore((state) => state.items);
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const has = (...values: string[]) => values.some((value) => value.toLowerCase().includes(q));
    const groups: { name: string; results: Result[] }[] = [
      { name: "Orders", results: orders.filter((o) => has(o.number, fullName(o.contact))).map((o) => ({ id: o.id, title: o.number, detail: fullName(o.contact), href: `/admin/orders/${o.id}` })) },
      { name: "Products", results: products.filter((p) => matchesQuery(p, q)).map((p) => ({ id: p.id, title: p.name, detail: p.sku, href: `/admin/products/${p.id}` })) },
      { name: "Customers", results: customers.filter((c) => has(fullName(c), c.email)).map((c) => ({ id: c.id, title: fullName(c), detail: c.email, href: `/admin/customers/${c.id}` })) },
    ];
    return groups.filter((group) => group.results.length).map((group) => ({ ...group, results: group.results.slice(0, 4) }));
  }, [query, products, orders, customers]);
}

export function AdminSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const groups = useAdminSearch(query);
  return (
    <Dialog open={open} onOpenChange={(next) => { setOpen(next); if (!next) setQuery(""); }}>
      <DialogTrigger className="flex h-10 items-center gap-2.5 border border-input bg-white px-3.5 text-sm text-muted-foreground hover:border-charcoal max-sm:size-11 max-sm:justify-center max-sm:border-0 max-sm:p-0 sm:w-56">
        <Search className="size-4" /><span className="max-sm:sr-only">Search admin</span>
      </DialogTrigger>
      <DialogContent className="top-0 max-h-dvh translate-y-0 gap-0 overflow-y-auto p-6 sm:top-24 sm:max-h-[70dvh] sm:max-w-xl">
        <DialogTitle className="sr-only">Search admin</DialogTitle>
        <DialogDescription className="sr-only">Find orders, products and customers</DialogDescription>
        <input type="search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search orders, products and customers" placeholder="Order number, product or customer" className="mr-8 border-b border-charcoal bg-transparent py-2.5 text-lg outline-none placeholder:text-muted-foreground" />
        {query.trim() && !groups.length && <p className="mt-6 text-sm text-muted-foreground">Nothing matches &ldquo;{query}&rdquo;.</p>}
        {groups.map((group) => (
          <section key={group.name} className="mt-6">
            <h2 className="mb-1 text-sm font-medium">{group.name}</h2>
            <ul>
              {group.results.map((result) => (
                <li key={result.id}>
                  <Link href={result.href} onClick={() => { setOpen(false); setQuery(""); }} className="-mx-3 flex min-h-11 items-center justify-between gap-4 px-3 text-sm hover:bg-ivory">
                    <span>{result.title}</span><span className="truncate text-muted-foreground">{result.detail}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </DialogContent>
    </Dialog>
  );
}
