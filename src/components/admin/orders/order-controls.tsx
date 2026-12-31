"use client";

import { useState, type FormEvent } from "react";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { TextareaField, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { ORDER_STATUS_LABELS, ORDER_STATUSES, PAYMENT_STATUS_LABELS } from "@/constants";
import { formatDateTime } from "@/lib/format";
import { addOrderNote, updateOrderStatus } from "@/services/orders";
import { useOrderStore } from "@/stores";
import type { Order, OrderStatus, PaymentStatus } from "@/types";
import { Panel } from "../admin-page";
import { attempt } from "../save";
import { FilterSelect } from "../toolbar";

export function OrderProgress({ order }: { order: Order }) {
  const [closing, setClosing] = useState<OrderStatus | null>(null);
  const [tracking, setTracking] = useState(order.trackingNumber);
  const change = (status: OrderStatus) => attempt(() => updateOrderStatus(order, status), `${order.number} is now ${ORDER_STATUS_LABELS[status].toLowerCase()}`);
  const isClosed = order.status === "cancelled" || order.status === "refunded";

  function choose(value: string) {
    const status = value as OrderStatus;
    if ((status === "cancelled" || status === "refunded") && !isClosed) setClosing(status);
    else change(status);
  }
  function saveTracking(event: FormEvent) {
    event.preventDefault();
    attempt(() => useOrderStore.getState().update(order.id, { trackingNumber: tracking.trim() }), "Tracking number saved");
  }

  return (
    <Panel title="Progress" className="no-print">
      <div className="space-y-5 [&_[data-slot=select-trigger]]:w-full">
        <div className="space-y-2"><p className="text-sm font-medium">Order status</p><FilterSelect label="Order status" value={order.status} onChange={choose} options={ORDER_STATUSES.map((s) => ({ value: s, label: ORDER_STATUS_LABELS[s] }))} /></div>
        <div className="space-y-2"><p className="text-sm font-medium">Payment status</p><FilterSelect label="Payment status" value={order.paymentStatus} onChange={(value) => attempt(() => useOrderStore.getState().update(order.id, { paymentStatus: value as PaymentStatus }), "Payment status saved")} options={Object.entries(PAYMENT_STATUS_LABELS).map(([value, label]) => ({ value, label }))} /></div>
        <form onSubmit={saveTracking} className="flex items-end gap-2"><TextField label="Tracking number" className="flex-1" value={tracking} onChange={(e) => setTracking(e.target.value)} /><Button type="submit" variant="outline">Save</Button></form>
      </div>
      <ConfirmDialog
        open={closing !== null}
        onOpenChange={(open) => !open && setClosing(null)}
        title={`Mark ${order.number} as ${closing}?`}
        text="Its items go back into stock, payment is marked as refunded and it stops counting towards revenue."
        confirmLabel={closing === "refunded" ? "Mark as refunded" : "Cancel order"}
        onConfirm={() => { if (closing) change(closing); setClosing(null); }}
      />
    </Panel>
  );
}

export function OrderNotes({ order }: { order: Order }) {
  const [text, setText] = useState("");
  function add(event: FormEvent) {
    event.preventDefault();
    if (text.trim() && attempt(() => addOrderNote(order, text.trim()), "Note added")) setText("");
  }
  return (
    <Panel title="Internal notes" className="no-print">
      <form onSubmit={add} className="space-y-3"><TextareaField label="Add a note" hint="Only admins see these." rows={3} value={text} onChange={(e) => setText(e.target.value)} /><Button type="submit" variant="outline" disabled={!text.trim()}>Add note</Button></form>
      <ul className="mt-5 divide-y">
        {order.notes.map((note) => <li key={note.id} className="py-3 text-sm"><p className="whitespace-pre-line">{note.text}</p><time dateTime={note.createdAt} className="text-muted-foreground">{formatDateTime(note.createdAt)}</time></li>)}
      </ul>
    </Panel>
  );
}
