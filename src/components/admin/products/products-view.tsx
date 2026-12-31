"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { StatusPill } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { useFormatPrice } from "@/hooks/use-store";
import { matchesQuery } from "@/lib/filter-products";
import { plural } from "@/lib/format";
import { getStock } from "@/lib/products";
import { duplicateProduct } from "@/services/admin";
import { useCategoryStore, useProductStore } from "@/stores";
import type { Product } from "@/types";
import { AdminPageHeader } from "../admin-page";
import { DataTable, type Column } from "../data-table";
import { RowMenu } from "../row-menu";
import { attempt } from "../save";
import { Thumb } from "../thumb";
import { FilterSelect, SearchInput, Toolbar } from "../toolbar";

function BulkActions({ ids, onDelete, onClear }: { ids: string[]; onDelete: () => void; onClear: () => void }) {
  const apply = (changes: Partial<Product>, message: string) => attempt(() => {
    const { update } = useProductStore.getState();
    ids.forEach((id) => update(id, changes));
    onClear();
  }, message);
  const count = plural(ids.length, "product");
  return (
    <div role="region" aria-label="Bulk actions" className="mb-5 flex flex-wrap items-center gap-2 bg-charcoal py-2 pr-2 pl-5 text-sm text-white [&_button]:text-white">
      <span className="mr-auto">{ids.length} selected</span>
      <Button size="sm" variant="ghost" className="hover:bg-white/10" onClick={() => apply({ status: "active" }, `${count} set to active`)}>Set active</Button>
      <Button size="sm" variant="ghost" className="hover:bg-white/10" onClick={() => apply({ status: "draft" }, `${count} set to draft`)}>Set draft</Button>
      <Button size="sm" variant="ghost" className="hover:bg-white/10" onClick={() => apply({ featured: true }, `${count} featured`)}>Feature</Button>
      <Button size="sm" variant="ghost" className="hover:bg-white/10" onClick={onDelete}>Delete</Button>
      <Button size="sm" variant="ghost" className="hover:bg-white/10" onClick={onClear}>Clear</Button>
    </div>
  );
}

export function ProductsView() {
  const products = useProductStore((state) => state.items);
  const categories = useCategoryStore((state) => state.items);
  const format = useFormatPrice();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<string[]>([]);
  const [deleting, setDeleting] = useState<string[]>([]);

  const categoryNames = useMemo(() => new Map(categories.map((c) => [c.id, c.name])), [categories]);
  const rows = products.filter((p) => matchesQuery(p, query) && (category === "all" || p.categoryId === category) && (status === "all" || p.status === status || (status === "sale" && p.salePrice !== null)));

  function duplicate(product: Product) {
    attempt(() => router.push(`/admin/products/${duplicateProduct(product).id}`), "Copied as a draft");
  }

  const columns: Column<Product>[] = [
    { id: "name", header: "Product", primary: true, sortValue: (p) => p.name, cell: (p) => (
      <Link href={`/admin/products/${p.id}`} className="flex items-center gap-3 py-0.5 hover:underline"><Thumb src={p.images[0]} /><span className="font-medium">{p.name}<span className="block font-normal text-muted-foreground">{p.sku}</span></span></Link>
    ) },
    { id: "category", header: "Category", sortValue: (p) => categoryNames.get(p.categoryId) ?? "", cell: (p) => categoryNames.get(p.categoryId) ?? "None" },
    { id: "status", header: "Status", sortValue: (p) => p.status, cell: (p) => <StatusPill tone={p.status === "active" ? "green" : "neutral"}>{p.status === "active" ? "Active" : "Draft"}</StatusPill> },
    { id: "stock", header: "Stock", align: "right", sortValue: (p) => getStock(p), cell: (p) => <span className={getStock(p) ? undefined : "text-destructive"}>{getStock(p)}</span> },
    { id: "price", header: "Price", align: "right", sortValue: (p) => p.salePrice ?? p.price, cell: (p) => <span>{format(p.salePrice ?? p.price)}{p.salePrice !== null && <s className="ml-2 text-muted-foreground">{format(p.price)}</s>}</span> },
    { id: "actions", header: "", cell: (p) => (
      <RowMenu label={p.name}>
        <DropdownMenuItem asChild><Link href={`/admin/products/${p.id}`}>Edit</Link></DropdownMenuItem>
        {p.status === "active" && <DropdownMenuItem asChild><Link href={`/products/${p.slug}`}>View in store</Link></DropdownMenuItem>}
        <DropdownMenuItem onSelect={() => duplicate(p)}>Duplicate</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => attempt(() => useProductStore.getState().update(p.id, { status: p.status === "active" ? "draft" : "active" }), `${p.name} is now ${p.status === "active" ? "a draft" : "active"}`)}>{p.status === "active" ? "Set to draft" : "Set to active"}</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={() => setDeleting([p.id])}>Delete</DropdownMenuItem>
      </RowMenu>
    ) },
  ];
  const deletingName = products.find((p) => p.id === deleting[0])?.name;

  return (
    <>
      <AdminPageHeader title="Products" detail={plural(products.length, "product")} actions={<Button asChild><Link href="/admin/products/new"><Plus /> Add product</Link></Button>} />
      <Toolbar>
        <SearchInput label="Search by name or SKU" value={query} onChange={setQuery} />
        <FilterSelect label="Category" value={category} onChange={setCategory} options={[{ value: "all", label: "All categories" }, ...categories.map((c) => ({ value: c.id, label: c.name }))]} />
        <FilterSelect label="Status" value={status} onChange={setStatus} options={[{ value: "all", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "sale", label: "On sale" }]} />
      </Toolbar>
      {selected.length > 0 && <BulkActions ids={selected} onDelete={() => setDeleting(selected)} onClear={() => setSelected([])} />}
      <DataTable label="Products" rows={rows} columns={columns} getId={(p) => p.id} rowLabel={(p) => p.name} selected={selected} onSelect={setSelected} emptyTitle="No products match" emptyText="Change the filters, or add a new product." />
      <ConfirmDialog
        open={deleting.length > 0}
        onOpenChange={(open) => !open && setDeleting([])}
        title={deleting.length === 1 ? `Delete ${deletingName}?` : `Delete ${plural(deleting.length, "product")}?`}
        text="This removes it from the store straight away. Past orders keep their details."
        confirmLabel="Delete"
        onConfirm={() => { attempt(() => useProductStore.getState().remove(...deleting), `${plural(deleting.length, "product")} deleted`); setSelected(selected.filter((id) => !deleting.includes(id))); setDeleting([]); }}
      />
    </>
  );
}
