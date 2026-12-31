"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { DEMO_ADMIN } from "@/constants";
import { loginSchema } from "@/lib/validation/schemas";
import { isAdminSessionActive, signInAdmin } from "@/services/admin";
import { useSessionStore } from "@/stores";

export function LoginForm() {
  const router = useRouter();
  const signedIn = useSessionStore((state) => state.hydrated && isAdminSessionActive(state.value.adminExpiresAt));
  const { register, handleSubmit, setError, setValue, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    if (signedIn) router.replace("/admin");
  }, [signedIn, router]);

  const submit = handleSubmit(async ({ email, password }) => {
    try {
      await signInAdmin(email, password);
    } catch (error) {
      setError("password", { message: error instanceof Error ? error.message : "Sign-in failed. Try again." });
    }
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <TextField label="Email" type="email" autoComplete="username" error={errors.email?.message} {...register("email")} />
      <TextField label="Password" type="password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting || signedIn}>{isSubmitting || signedIn ? "Signing in…" : "Sign in"}</Button>
      <div className="bg-ivory p-5 text-sm">
        <p className="font-medium">Demo details</p>
        <p className="mt-1 text-muted-foreground">{DEMO_ADMIN.email}<br />{DEMO_ADMIN.password}</p>
        <button type="button" className="mt-2 py-1 underline" onClick={() => { setValue("email", DEMO_ADMIN.email); setValue("password", DEMO_ADMIN.password); }}>Fill these in</button>
      </div>
    </form>
  );
}
