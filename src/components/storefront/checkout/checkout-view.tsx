"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";
import { AddressFields, ContactFields } from "@/components/forms/contact-address-fields";
import { EmptyState } from "@/components/shared/empty-state";
import { SmartImage } from "@/components/shared/smart-image";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { SHIPPING_METHODS } from "@/constants";
import { useCart, useCustomer, useFormatPrice } from "@/hooks/use-store";
import { checkoutSchema, type CheckoutValues } from "@/lib/validation/schemas";
import { placeOrder } from "@/services/orders";
import { useCartStore } from "@/stores";
import type { Customer, ShippingMethod } from "@/types";
import { PageHeading, PageLoading } from "../page-heading";
import { DiscountForm } from "./discount-form";
import { PaymentOptions } from "./payment-options";
import { ShippingOptions } from "./shipping-options";
import { Totals } from "./totals";

const FORM_ID = "checkout-form";

function defaultsFor(customer: Customer | null, shippingMethod: ShippingMethod): CheckoutValues {
  return {
    contact: { firstName: customer?.firstName ?? "", lastName: customer?.lastName ?? "", email: customer?.email ?? "", phone: customer?.phone ?? "" },
    address: customer?.address ?? { line1: "", line2: "", city: "", county: "", postcode: "" },
    shippingMethod,
    paymentMethod: "card",
    acceptTerms: false,
  };
}

function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t py-9">
      <h2 className="mb-6 font-serif text-2xl">{title}</h2>
      {children}
    </section>
  );
}

function OrderSummary({ submitting, error }: { submitting: boolean; error: string | null }) {
  const { items, totals, discountCode, shippingMethod, hasStockProblem } = useCart();
  const format = useFormatPrice();
  return (
    <section aria-label="Order summary" className="space-y-6 bg-ivory p-6 sm:p-8 lg:sticky lg:top-36">
      <h2 className="font-serif text-2xl">Your order</h2>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.key} className="flex items-center gap-4 text-sm">
            <SmartImage src={item.product.images[0]} alt="" width={56} height={68} className="h-17 w-14 object-cover" />
            <span className="flex-1">{item.product.name}<span className="block text-muted-foreground">{item.variant && `${item.variant.name}, `}qty {item.quantity}</span></span>
            <span className="tabular-nums">{format(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <DiscountForm />
      <Totals totals={totals} discountCode={discountCode} shippingLabel={SHIPPING_METHODS[shippingMethod].label} />
      {hasStockProblem && <p role="alert" className="text-sm text-destructive">Some quantities are more than we have. <Link href="/cart" className="underline">Update your bag</Link>.</p>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button type="submit" form={FORM_ID} size="lg" className="w-full" disabled={submitting || hasStockProblem}>
        {submitting ? "Placing your order…" : `Place order, ${format(totals.total)}`}
      </Button>
    </section>
  );
}

function CheckoutForm({ customer, onPlaced }: { customer: Customer | null; onPlaced: (orderId: string) => void }) {
  const { shippingMethod } = useCart();
  const patchCart = useCartStore((state) => state.patch);
  const [error, setError] = useState<string | null>(null);
  const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: defaultsFor(customer, shippingMethod),
  });
  const submit = handleSubmit(async (values) => {
    setError(null);
    try {
      onPlaced((await placeOrder(values)).id);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Your order couldn't be placed. Try again.");
    }
  });

  return (
    <div className="container-page grid items-start gap-12 pb-24 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
      <form id={FORM_ID} onSubmit={submit} noValidate>
        <Step title="Your details"><ContactFields register={register} errors={errors} /></Step>
        <Step title="Delivery address"><AddressFields register={register} errors={errors.address} /></Step>
        <Step title="Delivery method">
          <Controller control={control} name="shippingMethod" render={({ field }) => (
            <ShippingOptions name="shipping" value={field.value} onChange={(method) => { field.onChange(method); patchCart({ shippingMethod: method }); }} />
          )} />
        </Step>
        <Step title="Payment">
          <Controller control={control} name="paymentMethod" render={({ field }) => <PaymentOptions value={field.value} onChange={field.onChange} />} />
          <Controller control={control} name="acceptTerms" render={({ field, fieldState }) => (
            <div className="mt-7">
              <div className="flex items-center gap-3">
                <Checkbox id="accept-terms" ref={field.ref} checked={field.value} onCheckedChange={(checked) => field.onChange(checked === true)} aria-invalid={Boolean(fieldState.error)} />
                <label htmlFor="accept-terms" className="py-2 text-sm">I accept the <Link href="/terms" className="underline">terms and conditions</Link></label>
              </div>
              {fieldState.error && <p role="alert" className="text-sm text-destructive">{fieldState.error.message}</p>}
            </div>
          )} />
        </Step>
      </form>
      <OrderSummary submitting={isSubmitting} error={error} />
    </div>
  );
}

export function CheckoutView() {
  const { items, hydrated } = useCart();
  const { customer, hydrated: customerReady } = useCustomer();
  const [placed, setPlaced] = useState(false);
  const router = useRouter();
  if (!hydrated || !customerReady || placed) return <PageLoading />;
  if (!items.length) {
    return <EmptyState isPage className="py-32" icon={ShoppingBag} title="There's nothing to check out" text="Add something to your bag first." action={<Button asChild size="lg"><Link href="/products">Shop the collection</Link></Button>} />;
  }
  return (
    <>
      <PageHeading title="Checkout" text={customer ? undefined : "No account needed. We'll only use these details for this order."} />
      <CheckoutForm key={customer?.id ?? "guest"} customer={customer} onPlaced={(id) => { setPlaced(true); router.push(`/order-confirmation/${id}`); }} />
    </>
  );
}
