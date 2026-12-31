"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { SelectField, TextareaField, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { createId, slugify } from "@/lib/utils";
import { categorySchema, type CategoryValues } from "@/lib/validation/schemas";
import { useCategoryStore } from "@/stores";
import type { Category } from "@/types";
import { ImageInput } from "../image-inputs";
import { attempt } from "../save";

export function CategoryDialog({ category, onClose }: { category: Category | null; onClose: () => void }) {
  const { register, control, handleSubmit, setValue, setError, formState: { errors, dirtyFields, isSubmitted } } = useForm<CategoryValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: category ?? { name: "", slug: "", description: "", image: "", status: "active" },
  });
  const submit = handleSubmit((values) => {
    const { items, add, update } = useCategoryStore.getState();
    if (items.some((c) => c.slug === values.slug && c.id !== category?.id)) return setError("slug", { message: "Another category uses this address" });
    if (attempt(() => (category ? update(category.id, values) : add({ ...values, id: createId("cat") })), category ? "Category saved" : `${values.name} added`)) onClose();
  });
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-xl">
        <DialogTitle className="font-serif text-2xl font-normal">{category ? "Edit category" : "Add category"}</DialogTitle>
        <DialogDescription className="sr-only">Category details</DialogDescription>
        <form onSubmit={submit} noValidate className="space-y-5">
          <TextField label="Name" error={errors.name?.message} {...register("name", { onChange: (e) => { if (!category && !dirtyFields.slug) setValue("slug", slugify(e.target.value), { shouldValidate: isSubmitted }); } })} />
          <TextField label="Web address (slug)" error={errors.slug?.message} {...register("slug")} />
          <TextareaField label="Description" rows={3} error={errors.description?.message} {...register("description")} />
          <Controller control={control} name="image" render={({ field, fieldState }) => <ImageInput label="Image" value={field.value} onChange={field.onChange} error={fieldState.error && "Add an image"} />} />
          <SelectField control={control} name="status" label="Status" hint="Draft hides the category and everything in it." options={[{ value: "active", label: "Active" }, { value: "draft", label: "Draft" }]} />
          <div className="flex justify-end gap-3"><Button type="button" variant="outline" onClick={onClose}>Cancel</Button><Button type="submit">Save category</Button></div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
