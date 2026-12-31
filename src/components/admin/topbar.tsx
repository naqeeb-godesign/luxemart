"use client";

import { Bell, Menu } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { DEMO_ADMIN } from "@/constants";
import { useSettings } from "@/hooks/use-store";
import { getStockRows } from "@/lib/analytics";
import { fullName } from "@/lib/format";
import { signOutAdmin } from "@/services/admin";
import { useOrderStore, useProductStore } from "@/stores";
import { AdminSearch } from "./admin-search";
import { SidebarNav } from "./sidebar";

function useNotifications() {
  const orders = useOrderStore((state) => state.items);
  const products = useProductStore((state) => state.items);
  const { lowStockThreshold } = useSettings();
  return useMemo(() => [
    ...orders.filter((o) => o.status === "pending").map((o) => ({ id: o.id, title: `${o.number} is waiting`, detail: `From ${fullName(o.contact)}`, href: `/admin/orders/${o.id}` })),
    ...getStockRows(products).filter((r) => r.stock <= lowStockThreshold).map((r) => ({ id: r.id, title: r.stock ? `${r.stock} left` : "Sold out", detail: r.variantName ? `${r.name}, ${r.variantName}` : r.name, href: `/admin/inventory?level=${r.stock ? "low" : "out"}` })),
  ], [orders, products, lowStockThreshold]);
}

export function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const notifications = useNotifications();
  return (
    <header className="no-print sticky top-0 z-30 flex h-16 items-center gap-2 border-b bg-white px-4 sm:px-8">
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger className="-ml-2 grid size-11 place-items-center lg:hidden" aria-label="Open admin menu"><Menu className="size-5" strokeWidth={1.5} /></SheetTrigger>
        <SheetContent side="left" className="w-72 gap-0 border-0 bg-charcoal pt-10 pb-3 text-ivory">
          <SheetTitle className="sr-only">Admin menu</SheetTitle>
          <SheetDescription className="sr-only">Move between admin sections</SheetDescription>
          <SidebarNav onNavigate={() => setMenuOpen(false)} />
        </SheetContent>
      </Sheet>
      <AdminSearch />
      <div className="ml-auto flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger aria-label={`Notifications, ${notifications.length}`} className="relative grid size-11 place-items-center hover:text-gold-deep">
            <Bell className="size-5" strokeWidth={1.5} />
            {notifications.length > 0 && <span aria-hidden className="absolute top-2.5 right-2.5 size-2 rounded-full bg-gold ring-2 ring-white" />}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="max-h-96 w-80 max-w-[calc(100vw-2rem)] overflow-y-auto">
            <DropdownMenuLabel>{notifications.length ? `${notifications.length} things need attention` : "You're all caught up"}</DropdownMenuLabel>
            {notifications.slice(0, 12).map((n) => (
              <DropdownMenuItem key={n.id} asChild className="py-2.5"><Link href={n.href}><span>{n.title}<span className="block text-muted-foreground">{n.detail}</span></span></Link></DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger className="flex h-11 items-center gap-3 text-sm">
            <span aria-hidden className="grid size-9 place-items-center rounded-full bg-ivory font-serif">SA</span>
            <span className="max-md:sr-only">{DEMO_ADMIN.name}</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal text-muted-foreground">{DEMO_ADMIN.email}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild className="py-2.5"><Link href="/admin/settings">Store settings</Link></DropdownMenuItem>
            <DropdownMenuItem asChild className="py-2.5"><Link href="/">View store</Link></DropdownMenuItem>
            <DropdownMenuItem className="py-2.5" onSelect={signOutAdmin}>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
