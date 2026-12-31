"use client";

import { useId } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { PRICE_RANGES } from "@/constants";
import { useCatalogue, useSettings } from "@/hooks/use-store";
import type { ProductFilters } from "@/lib/filter-products";
import { formatCompactPrice } from "@/lib/format";

interface FilterPanelProps {
  filters: ProductFilters;
  onChange: (changes: Partial<ProductFilters>) => void;
  showCategories: boolean;
}

function FilterOption({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  const id = useId();
  return (
    <div className="flex items-center gap-3">
      <Checkbox id={id} checked={checked} onCheckedChange={onChange} />
      <label htmlFor={id} className="flex-1 cursor-pointer py-2 text-sm">{label}</label>
    </div>
  );
}

const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

export function FilterPanel({ filters, onChange, showCategories }: FilterPanelProps) {
  const { categories } = useCatalogue();
  const { currency } = useSettings();
  const money = (value: number) => formatCompactPrice(value, currency);
  const rangeLabel = (min: number, max: number) =>
    min === 0 ? `Under ${money(max)}` : max === Infinity ? `${money(min)} and over` : `${money(min)} to ${money(max)}`;
  const group = "border-t py-5";
  const legend = "mb-2 font-serif text-lg float-left w-full [&+*]:clear-both";
  return (
    <div>
      {showCategories && (
        <fieldset className={group}>
          <legend className={legend}>Category</legend>
          <div>
            {categories.map((c) => (
              <FilterOption key={c.id} label={c.name} checked={filters.categoryIds.includes(c.id)} onChange={() => onChange({ categoryIds: toggle(filters.categoryIds, c.id) })} />
            ))}
          </div>
        </fieldset>
      )}
      <fieldset className={group}>
        <legend className={legend}>Price</legend>
        <div>
          {PRICE_RANGES.map((r) => (
            <FilterOption key={r.value} label={rangeLabel(r.min, r.max)} checked={filters.priceRanges.includes(r.value)} onChange={() => onChange({ priceRanges: toggle(filters.priceRanges, r.value) })} />
          ))}
        </div>
      </fieldset>
      <fieldset className={group}>
        <legend className={legend}>Availability</legend>
        <div>
          <FilterOption label="In stock" checked={filters.inStock} onChange={() => onChange({ inStock: !filters.inStock })} />
          <FilterOption label="On sale" checked={filters.onSale} onChange={() => onChange({ onSale: !filters.onSale })} />
        </div>
      </fieldset>
    </div>
  );
}
