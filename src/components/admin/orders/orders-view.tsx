"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/shared/status-badge";
import { ORDER_STATUS_LABELS, ORDER_STATUSES, PAYMENT_STATUS_LABELS } from "@/constants";
import { useFormatPrice } from "@/hooks/use-store";
import { formatDate, fullName, plural } from "@/lib/format";
import { useOrderStore } from "@/stores";
import type { Order } from "@/types";
import { AdminPageHeader } from "../admin-page";
import { DataTable, type Column } from "../data-table";
import { FilterSelect, SearchInput, Toolbar } from "../toolbar";

export function useOrderColumns(): Column<Order>[] {
  const format = useFormatPrice();
  return [
    { id: "number", header: "Order", primary: true, sortValue: (o) => o.number, cell: (o) => <Link href={`/admin/orders/${o.id}`} className="inline-flex min-h-8 items-center font-medium hover:underline">{o.number}</Link> },
    { id: "date", header: "Date", sortValue: (o) => o.createdAt, cell: (o) => <span className="whitespace-nowrap">{formatDate(o.createdAt)}</span> },
    { id: "customer", header: "Customer", sortValue: (o) => fullName(o.contact), cell: (o) => fullName(o.contact) },
    { id: "status", header: "Status", sortValue: (o) => o.status, cell: (o) => <OrderStatusBadge status={o.status} /> },
    { id: "payment", header: "Payment", sortValue: (o) => o.paymentStatus, cell: (o) => <PaymentStatusBadge status={o.paymentStatus} /> },
    { id: "items", header: "Items", align: "right", sortValue: (o) => o.items.reduce((s, i) => s + i.quantity, 0), cell: (o) => o.items.reduce((s, i) => s + i.quantity, 0) },
    { id: "total", header: "Total", align: "right", sortValue: (o) => o.total, cell: (o) => format(o.total) },
  ];
}

export function OrdersView() {
  const orders = useOrderStore((state) => state.items);
  const initialStatus = useSearchParams().get("status");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState(ORDER_STATUSES.some((s) => s === initialStatus) ? initialStatus! : "all");
  const [payment, setPayment] = useState("all");
  const columns = useOrderColumns();
  const q = query.trim().toLowerCase();
  const rows = orders
    .filter((o) => (status === "all" || o.status === status) && (payment === "all" || o.paymentStatus === payment) && (!q || `${o.number} ${fullName(o.contact)} ${o.contact.email} ${o.items.map((i) => i.name).join(" ")}`.toLowerCase().includes(q)))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return (
    <>
      <AdminPageHeader title="Orders" detail={plural(orders.length, "order")} />
      <Toolbar>
        <SearchInput label="Search by number, customer or product" value={query} onChange={setQuery} />
        <FilterSelect label="Order status" value={status} onChange={setStatus} options={[{ value: "all", label: "Any status" }, ...ORDER_STATUSES.map((s) => ({ value: s, label: ORDER_STATUS_LABELS[s] }))]} />
        <FilterSelect label="Payment status" value={payment} onChange={setPayment} options={[{ value: "all", label: "Any payment" }, ...Object.entries(PAYMENT_STATUS_LABELS).map(([value, label]) => ({ value, label }))]} />
      </Toolbar>
      <DataTable label="Orders" rows={rows} columns={columns} getId={(o) => o.id} emptyTitle="No orders match" emptyText="Try a different search or filter." />
    </>
  );
}
