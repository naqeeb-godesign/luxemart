"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { StatusPill } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { useFormatPrice } from "@/hooks/use-store";
import { formatDate, plural } from "@/lib/format";
import { isExpired } from "@/lib/pricing";
import { useDiscountStore, useOrderStore } from "@/stores";
import type { Discount } from "@/types";
import { AdminPageHeader } from "../admin-page";
import { DataTable, type Column } from "../data-table";
import { RowMenu } from "../row-menu";
import { attempt } from "../save";
import { DiscountDialog } from "./discount-dialog";

export function DiscountsView() {
  const discounts = useDiscountStore((state) => state.items);
  const [editing, setEditing] = useState<Discount | "new" | null>(null);
  const [deleting, setDeleting] = useState<Discount | null>(null);
  const orders = useOrderStore((state) => state.items);
  const timesUsed = (discount: Discount) => orders.filter((o) => o.discountCode === discount.code).length;
  const format = useFormatPrice();
  const columns: Column<Discount>[] = [
    { id: "code", header: "Code", primary: true, sortValue: (d) => d.code, cell: (d) => <button type="button" onClick={() => setEditing(d)} className="min-h-9 font-medium hover:underline">{d.code}</button> },
    { id: "value", header: "Discount", cell: (d) => (d.type === "percentage" ? `${d.value}% off` : `${format(d.value)} off`) },
    { id: "minimum", header: "Minimum spend", sortValue: (d) => d.minimumPurchase, cell: (d) => (d.minimumPurchase ? format(d.minimumPurchase) : "None") },
    { id: "expires", header: "Expires", sortValue: (d) => d.expiresAt ?? "9", cell: (d) => (d.expiresAt ? formatDate(d.expiresAt) : "Never") },
    { id: "status", header: "Status", cell: (d) => (isExpired(d) ? <StatusPill tone="red">Expired</StatusPill> : <StatusPill tone={d.enabled ? "green" : "neutral"}>{d.enabled ? "Live" : "Off"}</StatusPill>) },
    { id: "used", header: "Times used", align: "right", sortValue: timesUsed, cell: timesUsed },
    { id: "enabled", header: "Enabled", cell: (d) => <Switch checked={d.enabled} aria-label={`Enable ${d.code}`} onCheckedChange={(enabled) => attempt(() => useDiscountStore.getState().update(d.id, { enabled }), `${d.code} turned ${enabled ? "on" : "off"}`)} /> },
    { id: "actions", header: "", cell: (d) => <RowMenu label={d.code}><DropdownMenuItem onSelect={() => setEditing(d)}>Edit</DropdownMenuItem><DropdownMenuItem variant="destructive" onSelect={() => setDeleting(d)}>Delete</DropdownMenuItem></RowMenu> },
  ];
  return (
    <>
      <AdminPageHeader title="Discounts" detail={plural(discounts.length, "code")} actions={<Button onClick={() => setEditing("new")}><Plus /> Add discount</Button>} />
      <DataTable label="Discounts" rows={discounts} columns={columns} getId={(d) => d.id} emptyTitle="No discounts yet" emptyText="Add a code for shoppers to use at checkout." />
      {editing && <DiscountDialog discount={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}
      <ConfirmDialog open={deleting !== null} onOpenChange={(open) => !open && setDeleting(null)} title={`Delete ${deleting?.code}?`} text="Shoppers won't be able to use it. Past orders keep their discount." confirmLabel="Delete" onConfirm={() => { if (deleting) attempt(() => useDiscountStore.getState().remove(deleting.id), `${deleting.code} deleted`); setDeleting(null); }} />
    </>
  );
}
