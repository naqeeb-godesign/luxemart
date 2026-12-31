"use client";

import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type ReactNode } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ADMIN_ROWS_PER_PAGE } from "@/constants";
import { cn } from "@/lib/utils";

export interface Column<T> {
  id: string;
  header: string;
  cell: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
  align?: "right";
  /** Shown full width, without a label, at the top of the mobile card. */
  primary?: boolean;
}

interface DataTableProps<T> {
  label: string;
  rows: T[];
  columns: Column<T>[];
  getId: (row: T) => string;
  rowLabel?: (row: T) => string;
  selected?: string[];
  onSelect?: (ids: string[]) => void;
  emptyTitle: string;
  emptyText?: string;
}

/** A sortable, paged table that becomes a list of labelled cards on small screens. */
export function DataTable<T>({ label, rows, columns, getId, rowLabel, selected, onSelect, emptyTitle, emptyText }: DataTableProps<T>) {
  const [sort, setSort] = useState<{ id: string; descending: boolean } | null>(null);
  const [page, setPage] = useState(0);
  const sortValue = columns.find((column) => column.id === sort?.id)?.sortValue;
  const sorted = sortValue
    ? [...rows].sort((a, b) => {
        const [x, y] = [sortValue(a), sortValue(b)];
        const order = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
        return sort?.descending ? -order : order;
      })
    : rows;
  const pages = Math.max(1, Math.ceil(rows.length / ADMIN_ROWS_PER_PAGE));
  const current = Math.min(page, pages - 1);
  const start = current * ADMIN_ROWS_PER_PAGE;
  const visible = sorted.slice(start, start + ADMIN_ROWS_PER_PAGE);
  const selectable = selected && onSelect;
  const allSelected = selectable && visible.length > 0 && visible.every((row) => selected.includes(getId(row)));

  if (!rows.length) return <EmptyState className="border bg-white" title={emptyTitle} text={emptyText} />;

  const toggleSort = (id: string) => { setSort(sort?.id === id ? { id, descending: !sort.descending } : { id, descending: false }); setPage(0); };
  const toggleAll = () => {
    const ids = visible.map(getId);
    onSelect?.(allSelected ? (selected ?? []).filter((id) => !ids.includes(id)) : [...new Set([...(selected ?? []), ...ids])]);
  };

  return (
    <div>
      <div className="md:overflow-x-auto md:border md:bg-white">
        <table className="w-full text-sm max-md:block">
          <caption className="sr-only">{label}</caption>
          <thead className="border-b text-left max-md:sr-only">
            <tr>
              {selectable && <th className="w-12 pl-5"><Checkbox checked={Boolean(allSelected)} onCheckedChange={toggleAll} aria-label="Select all on this page" /></th>}
              {columns.map((column) => (
                <th key={column.id} scope="col" aria-sort={sort?.id === column.id ? (sort.descending ? "descending" : "ascending") : undefined} className={cn("h-12 px-4 font-medium whitespace-nowrap first:pl-5 last:pr-5", column.align === "right" && "text-right")}>
                  {column.sortValue ? (
                    <button type="button" onClick={() => toggleSort(column.id)} className="inline-flex h-11 items-center gap-1.5 hover:text-gold-deep">
                      {column.header}
                      {sort?.id === column.id && (sort.descending ? <ArrowDown className="size-3.5" /> : <ArrowUp className="size-3.5" />)}
                    </button>
                  ) : column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="max-md:block max-md:space-y-3 md:divide-y">
            {visible.map((row) => {
              const id = getId(row);
              return (
                <tr key={id} className="transition-colors max-md:relative max-md:block max-md:border max-md:bg-white max-md:p-4 md:hover:bg-muted">
                  {selectable && (
                    <td className="max-md:absolute max-md:top-4 max-md:right-4 md:pl-5">
                      <Checkbox className="max-md:size-6" checked={selected.includes(id)} onCheckedChange={() => onSelect(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id])} aria-label={`Select ${rowLabel?.(row) ?? "row"}`} />
                    </td>
                  )}
                  {columns.map((column) => (
                    <td key={column.id} className={cn("max-md:flex max-md:min-h-9 max-md:items-center max-md:justify-between max-md:gap-4 md:px-4 md:py-3 md:first:pl-5 md:last:pr-5", column.align === "right" && "tabular-nums md:text-right", column.primary && selectable && "max-md:pr-10")}>
                      {!column.primary && column.header && <span className="text-muted-foreground md:hidden">{column.header}</span>}
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <nav aria-label={`${label} pages`} className="mt-4 flex items-center justify-between text-sm">
          <p className="text-muted-foreground">{start + 1} to {Math.min(start + ADMIN_ROWS_PER_PAGE, rows.length)} of {rows.length}</p>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" disabled={current === 0} onClick={() => setPage(current - 1)} aria-label="Previous page"><ChevronLeft /></Button>
            <Button variant="outline" size="icon" disabled={current === pages - 1} onClick={() => setPage(current + 1)} aria-label="Next page"><ChevronRight /></Button>
          </div>
        </nav>
      )}
    </div>
  );
}
