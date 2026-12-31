"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AddressFields } from "@/components/forms/contact-address-fields";
import { TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { DEMO_CUSTOMER_EMAIL } from "@/constants";
import { emailOnlySchema, registerSchema, type RegisterValues } from "@/lib/validation/schemas";
import { registerCustomer, signInCustomer } from "@/services/orders";

const messageOf = (error: unknown) => (error instanceof Error ? error.message : "Something went wrong. Try again.");

export function SignInForm() {
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(emailOnlySchema), defaultValues: { email: DEMO_CUSTOMER_EMAIL } });
  const submit = handleSubmit(async ({ email }) => {
    try {
      const customer = await signInCustomer(email);
      toast.success(`Welcome back, ${customer.firstName}`);
    } catch (error) {
      setError("email", { message: messageOf(error) });
    }
  });
  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <TextField label="Email" type="email" autoComplete="email" hint="Demo sign-in needs no password. This sample customer is ready to use." error={errors.email?.message} {...register("email")} />
      <Button type="submit" size="lg" disabled={isSubmitting}>{isSubmitting ? "Signing in…" : "Sign in"}</Button>
    </form>
  );
}

export function RegisterForm() {
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { firstName: "", lastName: "", email: "", phone: "", address: { line1: "", line2: "", city: "", county: "", postcode: "" } },
  });
  const submit = handleSubmit(async (values) => {
    try {
      await registerCustomer(values);
      toast.success(`Welcome, ${values.firstName}`);
    } catch (error) {
      setError("email", { message: messageOf(error) });
    }
  });
  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="First name" autoComplete="given-name" error={errors.firstName?.message} {...register("firstName")} />
        <TextField label="Last name" autoComplete="family-name" error={errors.lastName?.message} {...register("lastName")} />
        <TextField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <TextField label="Phone" type="tel" autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
      </div>
      <AddressFields register={register} errors={errors.address} />
      <Button type="submit" size="lg" variant="outline" disabled={isSubmitting}>{isSubmitting ? "Creating…" : "Create account"}</Button>
    </form>
  );
}

export function SignInPanel() {
  return (
    <div className="container-page grid gap-16 pb-24 lg:grid-cols-2 lg:gap-24">
      <section><h2 className="mb-6 font-serif text-3xl">Sign in</h2><SignInForm /></section>
      <section><h2 className="mb-6 font-serif text-3xl">Create an account</h2><RegisterForm /></section>
    </div>
  );
}
