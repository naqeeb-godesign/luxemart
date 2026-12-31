"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { useCart, useFormatPrice } from "@/hooks/use-store";
import { getDiscountProblem } from "@/lib/pricing";
import { discountCodeSchema } from "@/lib/validation/schemas";
import { useCartStore, useDiscountStore } from "@/stores";

export function DiscountForm() {
  const { totals, discountCode, discountProblem } = useCart();
  const format = useFormatPrice();
  const patch = useCartStore((state) => state.patch);
  const { register, handleSubmit, setError, reset, formState } = useForm({ resolver: zodResolver(discountCodeSchema), defaultValues: { code: "" } });

  // Stops the event so the form can sit beside the checkout form safely.
  const submit = handleSubmit(({ code }) => {
    const discount = useDiscountStore.getState().items.find((d) => d.code === code.trim().toUpperCase());
    const problem = getDiscountProblem(discount, totals.subtotal, format);
    if (problem || !discount) return setError("code", { message: problem ?? undefined });
    patch({ discountCode: discount.code });
    reset();
    toast.success(`${discount.code} applied`);
  });

  if (discountCode) {
    return (
      <div>
        <div className="flex items-center justify-between bg-white pl-4 text-sm">
          <span>{discountCode} {discountProblem ? "not applied" : "applied"}</span>
          <button type="button" onClick={() => patch({ discountCode: null })} aria-label={`Remove discount ${discountCode}`} className="grid size-11 place-items-center"><X className="size-4" /></button>
        </div>
        {discountProblem && <p role="alert" className="mt-2 text-sm text-destructive">{discountProblem}</p>}
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="flex items-start gap-2">
      <TextField label="Discount code" autoComplete="off" className="flex-1 [&_input]:bg-white [&_input]:uppercase" error={formState.errors.code?.message} {...register("code")} />
      <Button type="submit" variant="outline" className="mt-5.5">Apply</Button>
    </form>
  );
}
