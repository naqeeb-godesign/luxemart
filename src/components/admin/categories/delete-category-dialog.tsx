"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { plural } from "@/lib/format";
import { useCategoryStore, useProductStore } from "@/stores";
import type { Category } from "@/types";
import { attempt } from "../save";
import { FilterSelect } from "../toolbar";

/** Categories that still hold products must hand them to another category first. */
export function DeleteCategoryDialog({ category, onClose }: { category: Category; onClose: () => void }) {
  const others = useCategoryStore((state) => state.items).filter((c) => c.id !== category.id);
  const products = useProductStore((state) => state.items).filter((p) => p.categoryId === category.id);
  const [target, setTarget] = useState(others[0]?.id ?? "");

  function remove() {
    attempt(() => {
      products.forEach((p) => useProductStore.getState().update(p.id, { categoryId: target }));
      useCategoryStore.getState().remove(category.id);
    }, `${category.name} deleted`);
    onClose();
  }

  if (!products.length) {
    return <ConfirmDialog open onOpenChange={(open) => !open && onClose()} title={`Delete ${category.name}?`} text="This category is empty, so no products are affected." confirmLabel="Delete" onConfirm={remove} />;
  }
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogTitle className="font-serif text-xl font-normal">Move products before deleting {category.name}</DialogTitle>
        <DialogDescription>{others.length ? `It still holds ${plural(products.length, "product")}. Choose where they should go.` : `It holds ${plural(products.length, "product")} and is the only category. Add another category first.`}</DialogDescription>
        {others.length > 0 && <FilterSelect label="Move products to" value={target} onChange={setTarget} options={others.map((c) => ({ value: c.id, label: c.name }))} />}
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="destructive" disabled={!target} onClick={remove}>Move and delete</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
