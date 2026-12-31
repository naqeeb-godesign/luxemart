"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { useFormatPrice } from "@/hooks/use-store";
import { getCustomerStats } from "@/lib/analytics";
import { addressLines, formatDate, fullName, plural } from "@/lib/format";
import { useCustomerStore, useOrderStore } from "@/stores";
import type { Customer } from "@/types";
import { AdminPageHeader, Panel } from "../admin-page";
import { DataTable, type Column } from "../data-table";
import { useOrderColumns } from "../orders/orders-view";
import { SearchInput, Toolbar } from "../toolbar";

type Row = Customer & { orderCount: number; totalSpent: number };

export function CustomersView() {
  const customers = useCustomerStore((state) => state.items);
  const orders = useOrderStore((state) => state.items);
  const [query, setQuery] = useState("");
  const format = useFormatPrice();
  const all = useMemo<Row[]>(() => customers.map((c) => ({ ...c, ...getCustomerStats(c.id, orders) })).sort((a, b) => b.totalSpent - a.totalSpent), [customers, orders]);
  const q = query.trim().toLowerCase();
  const rows = all.filter((c) => `${fullName(c)} ${c.email} ${c.address.city} ${c.address.postcode}`.toLowerCase().includes(q));
  const columns: Column<Row>[] = [
    { id: "name", header: "Customer", primary: true, sortValue: fullName, cell: (c) => <Link href={`/admin/customers/${c.id}`} className="font-medium hover:underline">{fullName(c)}<span className="block font-normal break-all text-muted-foreground">{c.email}</span></Link> },
    { id: "city", header: "Location", sortValue: (c) => c.address.city, cell: (c) => c.address.city },
    { id: "joined", header: "Registered", sortValue: (c) => c.createdAt, cell: (c) => formatDate(c.createdAt) },
    { id: "orders", header: "Orders", align: "right", sortValue: (c) => c.orderCount, cell: (c) => c.orderCount },
    { id: "spent", header: "Total spent", align: "right", sortValue: (c) => c.totalSpent, cell: (c) => format(c.totalSpent) },
  ];
  return (
    <>
      <AdminPageHeader title="Customers" detail={plural(customers.length, "customer")} />
      <Toolbar><SearchInput label="Search by name, email or place" value={query} onChange={setQuery} /></Toolbar>
      <DataTable label="Customers" rows={rows} columns={columns} getId={(c) => c.id} emptyTitle="No customers match" emptyText="Try a different search." />
    </>
  );
}

export function CustomerDetail({ id }: { id: string }) {
  const customer = useCustomerStore((state) => state.items.find((c) => c.id === id));
  const orders = useOrderStore((state) => state.items);
  const columns = useOrderColumns().filter((c) => c.id !== "customer");
  const format = useFormatPrice();
  if (!customer) return <EmptyState isPage title="Customer not found" action={<Button asChild><Link href="/admin/customers">All customers</Link></Button>} />;
  const stats = getCustomerStats(id, orders);
  const facts = [["Total orders", stats.orderCount], ["Total spent", format(stats.totalSpent)], ["Registered", formatDate(customer.createdAt)]];
  return (
    <>
      <AdminPageHeader title={fullName(customer)} parent={{ label: "Customers", href: "/admin/customers" }} />
      <div className="grid items-start gap-5 xl:grid-cols-[1fr_2.4fr]">
        <div className="space-y-5">
          <Panel title="Contact"><address className="space-y-1 text-sm not-italic"><p className="break-all">{customer.email}</p><p>{customer.phone}</p><p className="pt-3">{addressLines(customer.address).map((line) => <span key={line} className="block">{line}</span>)}</p></address></Panel>
          <Panel title="Summary"><dl className="space-y-3 text-sm">{facts.map(([label, value]) => <div key={label} className="flex justify-between"><dt className="text-muted-foreground">{label}</dt><dd>{value}</dd></div>)}</dl></Panel>
        </div>
        <section><h2 className="mb-4 font-medium">Order history</h2><DataTable label="Order history" rows={stats.orders} columns={columns} getId={(o) => o.id} emptyTitle="No orders yet" /></section>
      </div>
    </>
  );
}
