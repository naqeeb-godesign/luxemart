"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, FormProvider, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { asNumber, asOptionalNumber, SelectField, SwitchField, TextareaField, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { PRODUCT_BADGES } from "@/constants";
import { createId, slugify } from "@/lib/utils";
import { productSchema, type ProductValues } from "@/lib/validation/schemas";
import { useCategoryStore, useProductStore } from "@/stores";
import type { Product, ProductBadge } from "@/types";
import { AdminPageHeader, Panel } from "../admin-page";
import { ImageListInput } from "../image-inputs";
import { attempt } from "../save";
import { SpecificationFields, VariantFields } from "./product-form-lists";

const BLANK: ProductValues = {
  name: "", slug: "", sku: "", brand: "", categoryId: "", description: "", price: 0, salePrice: null, images: [], stock: 0,
  variantLabel: "Size", variants: [], specifications: [], featured: false, badge: null, status: "active", seoTitle: "", seoDescription: "",
};

export function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const categories = useCategoryStore((state) => state.items);
  const form = useForm<ProductValues>({ resolver: zodResolver(productSchema), defaultValues: product ?? BLANK });
  const { register, control, handleSubmit, setValue, setError, formState: { errors, dirtyFields, isSubmitted } } = form;
  const hasVariants = useWatch({ control, name: "variants" }).length > 0;

  const submit = handleSubmit(
    (values) => {
      const { items, add, update } = useProductStore.getState();
      const others = items.filter((p) => p.id !== product?.id);
      if (others.some((p) => p.slug === values.slug)) return setError("slug", { message: "Another product uses this address" }, { shouldFocus: true });
      if (others.some((p) => p.sku === values.sku)) return setError("sku", { message: "Another product uses this SKU" }, { shouldFocus: true });
      const saved = attempt(
        () => (product ? update(product.id, values) : add({ ...values, id: createId("prod"), unitsSold: 0, createdAt: new Date().toISOString() })),
        product ? "Product saved" : `${values.name} added`,
      );
      if (saved) router.push("/admin/products");
    },
    () => { toast.error("Some details need fixing. They're marked in the form."); },
  );

  const name = register("name", {
    // Suggests a web address until one is typed by hand.
    onChange: (e) => { if (!product && !dirtyFields.slug) setValue("slug", slugify(e.target.value), { shouldValidate: isSubmitted }); },
  });

  return (
    <FormProvider {...form}>
      <form onSubmit={submit} noValidate>
        <AdminPageHeader
          title={product ? product.name : "Add product"}
          parent={{ label: "Products", href: "/admin/products" }}
          actions={<><Button asChild variant="outline"><Link href="/admin/products">Cancel</Link></Button><Button type="submit">Save product</Button></>}
        />
        <div className="grid items-start gap-5 xl:grid-cols-[2fr_1fr]">
          <div className="space-y-5">
            <Panel title="Details">
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField className="sm:col-span-2" label="Name" error={errors.name?.message} {...name} />
                <TextField label="Web address (slug)" error={errors.slug?.message} {...register("slug")} />
                <TextField label="SKU" error={errors.sku?.message} {...register("sku")} />
                <SelectField control={control} name="categoryId" label="Category" placeholder="Choose a category" options={categories.map((c) => ({ value: c.id, label: c.name }))} />
                <TextField label="Brand (optional)" {...register("brand")} />
                <TextareaField className="sm:col-span-2" label="Description" rows={5} error={errors.description?.message} {...register("description")} />
              </div>
            </Panel>
            <Panel title="Images">
              <Controller control={control} name="images" render={({ field, fieldState }) => <ImageListInput value={field.value} onChange={field.onChange} error={fieldState.error?.message} />} />
            </Panel>
            <Panel title="Variants"><VariantFields /></Panel>
            <Panel title="Specifications"><SpecificationFields /></Panel>
          </div>
          <div className="space-y-5">
            <Panel title="Visibility">
              <div className="space-y-6">
                <SelectField control={control} name="status" label="Status" options={[{ value: "active", label: "Active" }, { value: "draft", label: "Draft, hidden from the store" }]} />
                <SwitchField control={control} name="featured" label="Featured" hint="Shown first in listings and collections" />
                <Controller control={control} name="badge" render={({ field }) => (
                  <fieldset>
                    <legend className="mb-2 text-sm font-medium">Badge</legend>
                    <div className="flex flex-wrap gap-2">
                      {[null, ...PRODUCT_BADGES].map((badge: ProductBadge | null) => (
                        <label key={badge ?? "none"} className="cursor-pointer border px-3.5 py-2.5 text-sm has-checked:border-charcoal has-checked:bg-charcoal has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
                          <input type="radio" name="badge" className="sr-only" checked={field.value === badge} onChange={() => field.onChange(badge)} />{badge ?? "None"}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )} />
              </div>
            </Panel>
            <Panel title="Price and stock">
              <div className="space-y-5">
                <TextField label="Price (£)" type="number" step="0.01" min={0} error={errors.price?.message} {...register("price", asNumber)} />
                <TextField label="Sale price (£, optional)" type="number" step="0.01" min={0} error={errors.salePrice?.message} {...register("salePrice", asOptionalNumber)} />
                {hasVariants ? <p className="text-sm text-muted-foreground">Stock is set on each variant.</p> : <TextField label="Stock" type="number" min={0} error={errors.stock?.message} {...register("stock", asNumber)} />}
              </div>
            </Panel>
            <Panel title="Search engines">
              <div className="space-y-5">
                <TextField label="SEO title" hint="Up to 70 characters. Uses the name if empty." error={errors.seoTitle?.message} {...register("seoTitle")} />
                <TextareaField label="SEO description" hint="Up to 160 characters." error={errors.seoDescription?.message} {...register("seoDescription")} />
              </div>
            </Panel>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
