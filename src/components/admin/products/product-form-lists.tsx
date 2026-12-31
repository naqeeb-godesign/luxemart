"use client";

import { Plus, X } from "lucide-react";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";
import { asNumber, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { createId } from "@/lib/utils";
import type { ProductValues } from "@/lib/validation/schemas";

const removeButton = "grid size-11 place-items-center self-end hover:bg-ivory";

export function VariantFields() {
  const { control, register, formState: { errors } } = useFormContext<ProductValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "variants", keyName: "key" });
  const sku = useWatch({ control, name: "sku" });
  return (
    <div className="space-y-5">
      {fields.length > 0 && <TextField label="Option name" hint="What the variants are, such as Size or Colour" className="max-w-xs" {...register("variantLabel")} />}
      {fields.map((field, i) => {
        const e = errors.variants?.[i];
        return (
          <fieldset key={field.key} className="grid grid-cols-2 items-start gap-3 border-t pt-4 sm:grid-cols-[1.2fr_1.4fr_1fr_0.8fr_auto]">
            <legend className="sr-only">Variant {i + 1}</legend>
            <TextField label="Name" error={e?.name?.message} {...register(`variants.${i}.name`)} />
            <TextField label="SKU" error={e?.sku?.message} {...register(`variants.${i}.sku`)} />
            <TextField label="Price +/−" type="number" step="0.01" error={e?.priceAdjustment?.message} {...register(`variants.${i}.priceAdjustment`, asNumber)} />
            <TextField label="Stock" type="number" min={0} error={e?.stock?.message} {...register(`variants.${i}.stock`, asNumber)} />
            <button type="button" className={removeButton} onClick={() => remove(i)} aria-label={`Remove variant ${i + 1}`}><X className="size-4" /></button>
          </fieldset>
        );
      })}
      <Button type="button" variant="outline" onClick={() => append({ id: createId("var"), name: "", sku: `${sku || "SKU"}-${fields.length + 1}`, priceAdjustment: 0, stock: 0 })}><Plus /> Add variant</Button>
    </div>
  );
}

export function SpecificationFields() {
  const { control, register, formState: { errors } } = useFormContext<ProductValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "specifications" });
  return (
    <div className="space-y-4">
      {fields.map((field, i) => (
        <div key={field.id} className="grid grid-cols-[1fr_1.4fr_auto] items-start gap-3">
          <TextField label="Label" error={errors.specifications?.[i]?.label?.message} {...register(`specifications.${i}.label`)} />
          <TextField label="Value" error={errors.specifications?.[i]?.value?.message} {...register(`specifications.${i}.value`)} />
          <button type="button" className={`${removeButton} self-start mt-5.5`} onClick={() => remove(i)} aria-label={`Remove specification ${i + 1}`}><X className="size-4" /></button>
        </div>
      ))}
      <Button type="button" variant="outline" onClick={() => append({ label: "", value: "" })}><Plus /> Add specification</Button>
    </div>
  );
}
