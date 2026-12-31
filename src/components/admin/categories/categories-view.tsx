"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { StatusPill } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { plural } from "@/lib/format";
import { useCategoryStore, useProductStore } from "@/stores";
import type { Category } from "@/types";
import { AdminPageHeader } from "../admin-page";
import { DataTable, type Column } from "../data-table";
import { RowMenu } from "../row-menu";
import { Thumb } from "../thumb";
import { CategoryDialog } from "./category-dialog";
import { DeleteCategoryDialog } from "./delete-category-dialog";

export function CategoriesView() {
  const categories = useCategoryStore((state) => state.items);
  const products = useProductStore((state) => state.items);
  const [editing, setEditing] = useState<Category | "new" | null>(null);
  const [deleting, setDeleting] = useState<Category | null>(null);
  const countOf = (id: string) => products.filter((p) => p.categoryId === id).length;
  const columns: Column<Category>[] = [
    { id: "name", header: "Category", primary: true, sortValue: (c) => c.name, cell: (c) => (
      <button type="button" onClick={() => setEditing(c)} className="flex items-center gap-3 text-left hover:underline"><Thumb src={c.image} /><span className="font-medium">{c.name}<span className="block font-normal text-muted-foreground">/{c.slug}</span></span></button>
    ) },
    { id: "description", header: "Description", cell: (c) => <span className="text-muted-foreground max-md:text-right">{c.description}</span> },
    { id: "status", header: "Status", sortValue: (c) => c.status, cell: (c) => <StatusPill tone={c.status === "active" ? "green" : "neutral"}>{c.status === "active" ? "Active" : "Draft"}</StatusPill> },
    { id: "count", header: "Products", align: "right", sortValue: (c) => countOf(c.id), cell: (c) => countOf(c.id) },
    { id: "actions", header: "", cell: (c) => (
      <RowMenu label={c.name}>
        <DropdownMenuItem onSelect={() => setEditing(c)}>Edit</DropdownMenuItem>
        {c.status === "active" && <DropdownMenuItem asChild><Link href={`/categories/${c.slug}`}>View in store</Link></DropdownMenuItem>}
        <DropdownMenuItem variant="destructive" onSelect={() => setDeleting(c)}>Delete</DropdownMenuItem>
      </RowMenu>
    ) },
  ];
  return (
    <>
      <AdminPageHeader title="Categories" detail={plural(categories.length, "category", "categories")} actions={<Button onClick={() => setEditing("new")}><Plus /> Add category</Button>} />
      <DataTable label="Categories" rows={categories} columns={columns} getId={(c) => c.id} emptyTitle="No categories yet" emptyText="Add one to start organising products." />
      {editing && <CategoryDialog category={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}
      {deleting && <DeleteCategoryDialog category={deleting} onClose={() => setDeleting(null)} />}
    </>
  );
}
