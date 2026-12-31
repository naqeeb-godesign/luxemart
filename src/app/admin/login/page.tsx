import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "@/components/admin/login-form";
import { Logo } from "@/components/shared/logo";

export const metadata: Metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="relative bg-charcoal max-lg:hidden"><Image src="/images/editorial/perfume-glass.jpg" alt="" fill preload sizes="50vw" className="object-cover" /></div>
      <div className="grid place-items-center px-6 py-16">
        <div className="w-full max-w-sm">
          <Logo />
          <h1 className="display mt-12 mb-8 text-4xl">Store admin</h1>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
