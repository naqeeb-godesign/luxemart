"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { delay } from "@/lib/utils";
import { emailOnlySchema } from "@/lib/validation/schemas";

export function Newsletter() {
  const { register, handleSubmit, reset, formState } = useForm({ resolver: zodResolver(emailOnlySchema), defaultValues: { email: "" } });
  const submit = handleSubmit(async () => {
    await delay(600);
    toast.success("You're on the list", { description: "This is a demo, so no email will be sent." });
    reset();
  });
  return (
    <section className="bg-ivory">
      <div className="container-page grid gap-10 py-20 lg:grid-cols-2 lg:items-end lg:gap-24">
        <div>
          <h2 className="display text-4xl lg:text-5xl">Letters worth opening</h2>
          <p className="mt-4 max-w-md text-muted-foreground">New arrivals and private offers, about twice a month. Leave whenever you like.</p>
        </div>
        <form onSubmit={submit} noValidate className="flex items-start gap-3">
          <TextField label="Email address" type="email" autoComplete="email" placeholder="you@example.com" className="flex-1 [&_input]:bg-white" error={formState.errors.email?.message} {...register("email")} />
          <Button type="submit" className="mt-5.5" disabled={formState.isSubmitting}>{formState.isSubmitting ? "Joining…" : "Join"}</Button>
        </form>
      </div>
    </section>
  );
}
