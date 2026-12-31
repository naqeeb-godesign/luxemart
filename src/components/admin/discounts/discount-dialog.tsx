"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { asNumber, SelectField, SwitchField, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { createId } from "@/lib/utils";
import { discountSchema, type DiscountValues } from "@/lib/validation/schemas";
import { useDiscountStore } from "@/stores";
import type { Discount } from "@/types";
import { attempt } from "../save";

const localDate = (iso: string) => new Date(iso).toLocaleDateString("en-CA");

export function DiscountDialog({ discount, onClose }: { discount: Discount | null; onClose: () => void }) {
  const { register, control, handleSubmit, setError, formState: { errors } } = useForm<DiscountValues>({
    resolver: zodResolver(discountSchema),
    defaultValues: discount ? { ...discount, expiresAt: discount.expiresAt ? localDate(discount.expiresAt) : "" } : { code: "", type: "percentage", value: 10, minimumPurchase: 0, expiresAt: "", enabled: true },
  });
  const type = useWatch({ control, name: "type" });
  const submit = handleSubmit((values) => {
    const { items, add, update } = useDiscountStore.getState();
    if (items.some((d) => d.code === values.code && d.id !== discount?.id)) return setError("code", { message: "This code already exists" });
    // A code works until the end of its last day.
    const record = { ...values, expiresAt: values.expiresAt ? new Date(`${values.expiresAt}T23:59:59`).toISOString() : null };
    if (attempt(() => (discount ? update(discount.id, record) : add({ ...record, id: createId("disc") })), `${values.code} saved`)) onClose();
  });
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[92dvh] overflow-y-auto">
        <DialogTitle className="font-serif text-2xl font-normal">{discount ? "Edit discount" : "Add discount"}</DialogTitle>
        <DialogDescription className="sr-only">Discount details</DialogDescription>
        <form onSubmit={submit} noValidate className="space-y-5">
          <TextField label="Code" className="[&_input]:uppercase" error={errors.code?.message} {...register("code")} />
          <div className="grid items-start gap-5 sm:grid-cols-2">
            <SelectField control={control} name="type" label="Type" options={[{ value: "percentage", label: "Percentage" }, { value: "fixed", label: "Fixed amount" }]} />
            <TextField label={type === "percentage" ? "Percentage off" : "Amount off (£)"} type="number" step="0.01" min={0} error={errors.value?.message} {...register("value", asNumber)} />
            <TextField label="Minimum purchase (£)" type="number" step="0.01" min={0} error={errors.minimumPurchase?.message} {...register("minimumPurchase", asNumber)} />
            <TextField label="Last day (optional)" type="date" error={errors.expiresAt?.message} {...register("expiresAt")} />
          </div>
          <SwitchField control={control} name="enabled" label="Enabled" hint="Shoppers can use it at checkout" />
          <div className="flex justify-end gap-3"><Button type="button" variant="outline" onClick={onClose}>Cancel</Button><Button type="submit">Save discount</Button></div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
