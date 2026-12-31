"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { StatusPill } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSettings } from "@/hooks/use-store";
import { getStockRows, type StockRow } from "@/lib/analytics";
import { plural } from "@/lib/format";
import { getStockLevel, withStockChange, type StockLevel } from "@/lib/products";
import { useCategoryStore, useProductStore } from "@/stores";
import { AdminPageHeader } from "../admin-page";
import { DataTable, type Column } from "../data-table";
import { attempt } from "../save";
import { Thumb } from "../thumb";
import { FilterSelect, SearchInput, Toolbar } from "../toolbar";

const LEVELS: Record<StockLevel, { label: string; tone: "red" | "gold" | "green" }> = {
  out: { label: "Out of stock", tone: "red" },
  low: { label: "Low stock", tone: "gold" },
  in: { label: "In stock", tone: "green" },
};

function StockEditor({ row }: { row: StockRow }) {
  const [draft, setDraft] = useState(String(row.stock));
  const label = row.variantName ? `${row.name}, ${row.variantName}` : row.name;
  const next = /^\d{1,6}$/.test(draft) ? Number(draft) : null;
  const changed = next !== row.stock;
  function save() {
    if (next === null || !changed) return;
    const { items, update } = useProductStore.getState();
    const product = items.find((p) => p.id === row.productId);
    if (product) attempt(() => update(product.id, withStockChange(product, row.variantId, next - row.stock)), `${label}: ${next} in stock`);
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); save(); }} className="flex items-center justify-end gap-2">
      <Input type="number" min={0} inputMode="numeric" value={draft} onChange={(e) => setDraft(e.target.value)} aria-label={`Stock of ${label}`} aria-invalid={next === null} className="w-24 text-right" />
      <Button type="submit" variant="outline" disabled={next === null || !changed}>Update</Button>
    </form>
  );
}

export function InventoryView() {
  const products = useProductStore((state) => state.items);
  const categories = useCategoryStore((state) => state.items);
  const { lowStockThreshold } = useSettings();
  const initialLevel = useSearchParams().get("level");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState(["low", "out", "in", "attention"].includes(initialLevel ?? "") ? initialLevel! : "all");
  const levelOf = (row: StockRow) => getStockLevel(row.stock, lowStockThreshold);
  const all = getStockRows(products);
  const q = query.trim().toLowerCase();
  const rows = all.filter((r) => `${r.name} ${r.variantName ?? ""} ${r.sku}`.toLowerCase().includes(q) && (category === "all" || r.categoryId === category) && (level === "all" || levelOf(r) === level || (level === "attention" && levelOf(r) !== "in")));
  const count = (value: StockLevel) => all.filter((r) => levelOf(r) === value).length;
  const columns: Column<StockRow>[] = [
    { id: "name", header: "Product", primary: true, sortValue: (r) => r.name, cell: (r) => <Link href={`/admin/products/${r.productId}`} className="flex items-center gap-3 hover:underline"><Thumb src={r.image} /><span className="font-medium">{r.name}{r.variantName && <span className="block font-normal text-muted-foreground">{r.variantName}</span>}</span></Link> },
    { id: "sku", header: "SKU", sortValue: (r) => r.sku, cell: (r) => <span className="whitespace-nowrap text-muted-foreground">{r.sku}</span> },
    { id: "level", header: "Level", sortValue: (r) => r.stock, cell: (r) => <StatusPill tone={LEVELS[levelOf(r)].tone}>{LEVELS[levelOf(r)].label}</StatusPill> },
    { id: "stock", header: "Available", align: "right", sortValue: (r) => r.stock, cell: (r) => <StockEditor key={r.stock} row={r} /> },
  ];
  return (
    <>
      <AdminPageHeader title="Inventory" detail={`${plural(count("low"), "item")} low, ${count("out")} out of stock. Low means ${lowStockThreshold} or fewer.`} />
      <Toolbar>
        <SearchInput label="Search by product or SKU" value={query} onChange={setQuery} />
        <FilterSelect label="Category" value={category} onChange={setCategory} options={[{ value: "all", label: "All categories" }, ...categories.map((c) => ({ value: c.id, label: c.name }))]} />
        <FilterSelect label="Stock level" value={level} onChange={setLevel} options={[{ value: "all", label: "Any level" }, { value: "attention", label: "Low or out of stock" }, { value: "low", label: "Low stock" }, { value: "out", label: "Out of stock" }, { value: "in", label: "In stock" }]} />
      </Toolbar>
      <DataTable label="Inventory" rows={rows} columns={columns} getId={(r) => r.id} emptyTitle="Nothing matches" emptyText="Try a different search or filter." />
    </>
  );
}
