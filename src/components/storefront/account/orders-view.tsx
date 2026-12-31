"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { PackageOpen } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { TextField } from "@/components/forms/fields";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { useCustomer } from "@/hooks/use-store";
import { useOrderStore } from "@/stores";
import { PageHeading, PageLoading } from "../page-heading";
import { OrderList } from "./order-list";

const lookupSchema = z.object({
  number: z.string().trim().min(1, "Enter your order number"),
  email: z.email("Enter the email used for the order"),
});

function OrderLookup() {
  const orders = useOrderStore((state) => state.items);
  const [foundId, setFoundId] = useState<string | null>(null);
  const { register, handleSubmit, setError, formState: { errors } } = useForm({ resolver: zodResolver(lookupSchema), defaultValues: { number: "", email: "" } });
  const found = orders.find((order) => order.id === foundId);
  const submit = handleSubmit(({ number, email }) => {
    const match = orders.find((o) => o.number === number.toUpperCase() && o.contact.email.toLowerCase() === email.toLowerCase());
    setFoundId(match?.id ?? null);
    if (!match) setError("number", { message: "No order matches that number and email" });
  });
  return (
    <div className="container-page grid gap-14 pb-24 lg:grid-cols-[1fr_2fr]">
      <form onSubmit={submit} noValidate className="space-y-5">
        <TextField label="Order number" placeholder="LM-1085" error={errors.number?.message} {...register("number")} />
        <TextField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <Button type="submit" size="lg">Find order</Button>
        <p className="text-sm text-muted-foreground">Have an account? <Link href="/account" className="underline">Sign in</Link> to see every order.</p>
      </form>
      <div aria-live="polite">{found && <OrderList key={found.id} orders={[found]} openFirst />}</div>
    </div>
  );
}

export function OrdersView() {
  const { customer, orders, hydrated } = useCustomer();
  if (!hydrated) return <PageLoading />;
  if (!customer) return <><PageHeading title="Find an order" text="Enter the number from your confirmation page." /><OrderLookup /></>;
  return (
    <>
      <PageHeading title="Your orders" />
      <div className="container-page max-w-5xl pb-24">
        {orders.length ? <OrderList orders={orders} openFirst /> : <EmptyState icon={PackageOpen} title="No orders yet" action={<Button asChild><Link href="/products">Start shopping</Link></Button>} />}
      </div>
    </>
  );
}
