"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { TextareaField, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/hooks/use-store";
import { delay } from "@/lib/utils";
import { messageSchema } from "@/lib/validation/schemas";

export function ContactDetails() {
  const settings = useSettings();
  return (
    <address className="space-y-5 text-muted-foreground not-italic">
      <p><span className="block font-serif text-lg text-charcoal">Write</span><a className="hover:text-gold-deep" href={`mailto:${settings.email}`}>{settings.email}</a></p>
      <p><span className="block font-serif text-lg text-charcoal">Call</span>{settings.phone}<br />Monday to Friday, 9am to 5pm</p>
      <p><span className="block font-serif text-lg text-charcoal">Visit</span>{settings.address}</p>
    </address>
  );
}

export function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(messageSchema), defaultValues: { name: "", email: "", message: "" } });
  const submit = handleSubmit(async () => {
    await delay(700);
    toast.success("Thank you for your message", { description: "This is a demo, so it hasn't been sent anywhere." });
    reset();
  });
  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <TextField label="Name" autoComplete="name" error={errors.name?.message} {...register("name")} />
      <TextField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <TextareaField label="Message" rows={6} error={errors.message?.message} {...register("message")} />
      <Button type="submit" size="lg" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send message"}</Button>
    </form>
  );
}
