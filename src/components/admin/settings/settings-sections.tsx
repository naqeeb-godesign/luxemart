"use client";

import { Plus, X } from "lucide-react";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";
import { asNumber, SelectField, SwitchField, TextareaField, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { CURRENCIES } from "@/constants";
import type { SettingsValues } from "@/lib/validation/schemas";
import { Panel } from "../admin-page";
import { ImageInput } from "../image-inputs";

const grid = "grid gap-5 sm:grid-cols-2";

export function StoreSection() {
  const { register, control, formState: { errors: e } } = useFormContext<SettingsValues>();
  return (
    <Panel title="Store">
      <div className={grid}>
        <TextField label="Store name" error={e.storeName?.message} {...register("storeName")} />
        <TextField label="Tagline" {...register("tagline")} />
        <TextField label="Email" type="email" error={e.email?.message} {...register("email")} />
        <TextField label="Phone" type="tel" error={e.phone?.message} {...register("phone")} />
        <TextField className="sm:col-span-2" label="Address" error={e.address?.message} {...register("address")} />
        <div className="sm:col-span-2"><Controller control={control} name="logo" render={({ field, fieldState }) => <ImageInput contain label="Logo" value={field.value} onChange={field.onChange} error={fieldState.error?.message} />} /><p className="mt-2 text-sm text-muted-foreground">Without a logo, the store name is shown.</p></div>
      </div>
    </Panel>
  );
}

export function MoneySection() {
  const { register, control, formState: { errors: e } } = useFormContext<SettingsValues>();
  return (
    <>
      <Panel title="Delivery">
        <div className="grid gap-5 sm:grid-cols-3">
          <TextField label="Standard rate" type="number" step="0.01" min={0} error={e.standardShippingRate?.message} {...register("standardShippingRate", asNumber)} />
          <TextField label="Express rate" type="number" step="0.01" min={0} error={e.expressShippingRate?.message} {...register("expressShippingRate", asNumber)} />
          <TextField label="Free standard delivery from" type="number" step="0.01" min={0} error={e.freeShippingThreshold?.message} {...register("freeShippingThreshold", asNumber)} />
        </div>
      </Panel>
      <Panel title="Currency, tax and stock">
        <div className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-3">
            <SelectField control={control} name="currency" label="Currency" hint="Changes the symbol only" options={CURRENCIES.map((c) => ({ value: c, label: c }))} />
            <TextField label="VAT rate (%)" type="number" step="0.1" min={0} error={e.taxRate?.message} {...register("taxRate", asNumber)} />
            <TextField label="Low-stock level" type="number" min={0} error={e.lowStockThreshold?.message} {...register("lowStockThreshold", asNumber)} />
          </div>
          <SwitchField control={control} name="pricesIncludeTax" label="Prices include VAT" hint="Turn off to add VAT at checkout" />
        </div>
      </Panel>
    </>
  );
}

export function PromotionSection() {
  const { register, control, formState: { errors: e } } = useFormContext<SettingsValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "announcements" });
  return (
    <>
      <Panel title="Announcement bar">
        <div className="space-y-3">
          {fields.map((field, i) => (
            <div key={field.id} className="flex items-start gap-2">
              <TextField hideLabel label={`Announcement ${i + 1}`} className="flex-1" error={e.announcements?.[i]?.text?.message} {...register(`announcements.${i}.text`)} />
              <button type="button" onClick={() => remove(i)} aria-label={`Remove announcement ${i + 1}`} className="mt-2 grid size-11 place-items-center hover:bg-ivory"><X className="size-4" /></button>
            </div>
          ))}
          <Button type="button" variant="outline" onClick={() => append({ text: "" })}><Plus /> Add announcement</Button>
        </div>
      </Panel>
      <Panel title="Homepage banner">
        <div className={grid}>
          <SwitchField className="sm:col-span-2" control={control} name="promoBanner.enabled" label="Show the banner" />
          <TextField className="sm:col-span-2" label="Title" error={e.promoBanner?.title?.message} {...register("promoBanner.title")} />
          <TextareaField className="sm:col-span-2" label="Text" rows={2} {...register("promoBanner.text")} />
          <TextField label="Button label" error={e.promoBanner?.linkLabel?.message} {...register("promoBanner.linkLabel")} />
          <TextField label="Button page" error={e.promoBanner?.linkHref?.message} {...register("promoBanner.linkHref")} />
        </div>
      </Panel>
      <Panel title="Social media">
        <div className={grid}>
          <TextField label="Instagram" type="url" error={e.social?.instagram?.message} {...register("social.instagram")} />
          <TextField label="Facebook" type="url" error={e.social?.facebook?.message} {...register("social.facebook")} />
          <TextField label="Pinterest" type="url" error={e.social?.pinterest?.message} {...register("social.pinterest")} />
          <TextField label="TikTok" type="url" error={e.social?.tiktok?.message} {...register("social.tiktok")} />
        </div>
      </Panel>
    </>
  );
}
