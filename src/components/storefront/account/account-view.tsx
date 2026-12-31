"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { PackageOpen } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AddressFields } from "@/components/forms/contact-address-fields";
import { TextField } from "@/components/forms/fields";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { useCustomer } from "@/hooks/use-store";
import { addressLines, fullName } from "@/lib/format";
import { registerSchema, type RegisterValues } from "@/lib/validation/schemas";
import { useCustomerStore, useSessionStore } from "@/stores";
import type { Customer } from "@/types";
import { PageHeading, PageLoading } from "../page-heading";
import { OrderList } from "./order-list";
import { SignInPanel } from "./sign-in";

function DetailsForm({ customer, onDone }: { customer: Customer; onDone: () => void }) {
  const { register, handleSubmit, setError, formState: { errors } } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema), defaultValues: customer });
  const submit = handleSubmit((values) => {
    const { items, update } = useCustomerStore.getState();
    const email = values.email.toLowerCase();
    if (items.some((c) => c.email === email && c.id !== customer.id)) return setError("email", { message: "Another account uses that email" });
    update(customer.id, { ...values, email });
    toast.success("Details saved");
    onDone();
  });
  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <TextField label="First name" error={errors.firstName?.message} {...register("firstName")} />
      <TextField label="Last name" error={errors.lastName?.message} {...register("lastName")} />
      <TextField label="Email" type="email" error={errors.email?.message} {...register("email")} />
      <TextField label="Phone" type="tel" error={errors.phone?.message} {...register("phone")} />
      <AddressFields register={register} errors={errors.address} />
      <div className="flex gap-3"><Button type="submit">Save</Button><Button type="button" variant="outline" onClick={onDone}>Cancel</Button></div>
    </form>
  );
}

export function AccountView() {
  const { customer, orders, hydrated } = useCustomer();
  const [editing, setEditing] = useState(false);
  const patch = useSessionStore((state) => state.patch);
  if (!hydrated) return <PageLoading />;
  if (!customer) return <><PageHeading title="Your account" text="Sign in to see your orders and check out faster." /><SignInPanel /></>;
  return (
    <>
      <PageHeading title={`Hello, ${customer.firstName}`} />
      <div className="container-page grid items-start gap-14 pb-24 lg:grid-cols-[1fr_2.2fr] lg:gap-20">
        <section className="bg-ivory p-7 [&_input]:bg-white">
          <h2 className="mb-5 font-serif text-2xl">Your details</h2>
          {editing ? <DetailsForm customer={customer} onDone={() => setEditing(false)} /> : (
            <>
              <address className="space-y-1 text-sm not-italic">
                <p>{fullName(customer)}</p><p className="break-all">{customer.email}</p><p>{customer.phone}</p>
                <p className="pt-3 text-muted-foreground">{addressLines(customer.address).join(", ")}</p>
              </address>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button variant="outline" onClick={() => setEditing(true)}>Edit</Button>
                <Button variant="ghost" onClick={() => { patch({ customerId: null }); toast("You're signed out"); }}>Sign out</Button>
              </div>
            </>
          )}
        </section>
        <section>
          <h2 className="mb-5 font-serif text-2xl">Orders</h2>
          {orders.length ? <OrderList orders={orders} /> : <EmptyState icon={PackageOpen} title="No orders yet" action={<Button asChild><Link href="/products">Start shopping</Link></Button>} />}
        </section>
      </div>
    </>
  );
}
