"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { OrderStatusBadge, StatusPill } from "@/components/shared/status-badge";
import { useFormatPrice, useSettings } from "@/hooks/use-store";
import { getActivity, getCategorySales, getProductSales, getStatusCounts, getStockRows, getTrend, sumRevenue } from "@/lib/analytics";
import { formatRelative, fullName, plural } from "@/lib/format";
import { useCategoryStore, useCustomerStore, useOrderStore, useProductStore } from "@/stores";
import type { Order } from "@/types";
import { AdminPageHeader, Panel } from "../admin-page";
import { DataTable, type Column } from "../data-table";
import { Thumb } from "../thumb";
import { FilterSelect } from "../toolbar";
import { CategoryChart, RevenueChart, SalesChart, StatusChart } from "./charts";

const DAY = 86_400_000;
const RANGES = [
  { value: "30", label: "Last 30 days" },
  { value: "91", label: "Last 3 months" },
  { value: "182", label: "Last 6 months" },
];

function useDashboard(days: number) {
  const orders = useOrderStore((state) => state.items);
  const products = useProductStore((state) => state.items);
  const customers = useCustomerStore((state) => state.items);
  const categories = useCategoryStore((state) => state.items);
  const { lowStockThreshold } = useSettings();
  const [now] = useState(() => Date.now());
  return useMemo(() => {
    const from = now - days * DAY;
    const recent = orders.filter((o) => new Date(o.createdAt).getTime() > from);
    return {
      orders,
      revenue: sumRevenue(orders),
      productCount: products.length,
      customerCount: customers.length,
      pending: orders.filter((o) => o.status === "pending").length,
      lowStock: getStockRows(products).filter((r) => r.stock <= lowStockThreshold).sort((a, b) => a.stock - b.stock),
      trend: getTrend(orders, days, Math.max(now, ...orders.slice(0, 1).map((o) => new Date(o.createdAt).getTime()))),
      statuses: getStatusCounts(recent),
      categorySales: getCategorySales(recent, products, categories),
      topProducts: getProductSales(recent).slice(0, 5),
      activity: getActivity(orders, customers),
    };
  }, [orders, products, customers, categories, lowStockThreshold, now, days]);
}

function Stat({ label, value, href }: { label: string; value: string | number; href: string }) {
  return (
    <Link href={href} className="border-r border-b bg-white p-5 transition-colors hover:bg-ivory">
      <span className="block text-sm text-muted-foreground">{label}</span>
      <span className="mt-2 block text-2xl font-medium">{value}</span>
    </Link>
  );
}

export function DashboardView() {
  const [range, setRange] = useState("91");
  const data = useDashboard(Number(range));
  const format = useFormatPrice();
  const columns: Column<Order>[] = [
    { id: "number", header: "Order", primary: true, cell: (o) => <Link href={`/admin/orders/${o.id}`} className="font-medium hover:underline">{o.number}</Link> },
    { id: "customer", header: "Customer", cell: (o) => fullName(o.contact) },
    { id: "status", header: "Status", cell: (o) => <OrderStatusBadge status={o.status} /> },
    { id: "total", header: "Total", align: "right", cell: (o) => format(o.total) },
  ];
  const recentOrders = [...data.orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6);
  const more = "text-sm text-muted-foreground underline-offset-4 hover:underline";

  return (
    <>
      <AdminPageHeader title="Dashboard" />
      <div className="mb-8 grid grid-cols-2 border-t border-l md:grid-cols-3 2xl:grid-cols-6">
        <Stat label="Total revenue" value={format(data.revenue)} href="/admin/orders" />
        <Stat label="Total orders" value={data.orders.length} href="/admin/orders" />
        <Stat label="Total products" value={data.productCount} href="/admin/products" />
        <Stat label="Total customers" value={data.customerCount} href="/admin/customers" />
        <Stat label="Pending orders" value={data.pending} href="/admin/orders?status=pending" />
        <Stat label="Low or sold out" value={data.lowStock.length} href="/admin/inventory?level=attention" />
      </div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-2xl">Performance</h2>
        <FilterSelect label="Period" value={range} onChange={setRange} options={RANGES} />
      </div>
      <div className="grid gap-5 xl:grid-cols-3">
        <RevenueChart data={data.trend} />
        <SalesChart data={data.trend} />
        <CategoryChart data={data.categorySales} />
        <StatusChart data={data.statuses} />
        <Panel title="Recent orders" className="xl:col-span-2" action={<Link href="/admin/orders" className={more}>All orders</Link>}>
          <DataTable label="Recent orders" rows={recentOrders} columns={columns} getId={(o) => o.id} emptyTitle="No orders yet" />
        </Panel>
        <Panel title="Top-selling products">
          {!data.topProducts.length && <p className="text-sm text-muted-foreground">No sales in this period.</p>}
          <ol className="space-y-4">
            {data.topProducts.map((p) => (
              <li key={p.productId} className="flex items-center gap-3 text-sm">
                <Thumb src={p.image} />
                <span className="flex-1">{p.name}<span className="block text-muted-foreground">{p.units} sold</span></span>
                <span className="tabular-nums">{format(p.revenue)}</span>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel title="Low-stock alerts" action={<Link href="/admin/inventory?level=attention" className={more}>Inventory</Link>}>
          {!data.lowStock.length && <p className="text-sm text-muted-foreground">Everything is well stocked.</p>}
          <ul className="space-y-4">
            {data.lowStock.slice(0, 6).map((r) => (
              <li key={r.id} className="flex items-center gap-3 text-sm">
                <span className="flex-1"><Link href={`/admin/products/${r.productId}`} className="hover:underline">{r.name}</Link>{r.variantName && <span className="block text-muted-foreground">{r.variantName}</span>}</span>
                <StatusPill tone={r.stock ? "gold" : "red"}>{r.stock ? `${r.stock} left` : "Sold out"}</StatusPill>
              </li>
            ))}
          </ul>
          {data.lowStock.length > 6 && <p className="mt-4 text-sm text-muted-foreground">And {plural(data.lowStock.length - 6, "more item")}</p>}
        </Panel>
        <Panel title="Recent activity" className="xl:col-span-2">
          <ul className="divide-y">
            {data.activity.map((a) => (
              <li key={a.id} className="flex flex-wrap justify-between gap-x-6 py-3 text-sm first:pt-0 last:pb-0"><Link href={a.href} className="hover:underline">{a.text}</Link><time dateTime={a.createdAt} className="text-muted-foreground">{formatRelative(a.createdAt)}</time></li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
