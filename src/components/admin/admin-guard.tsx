"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { isAdminSessionActive } from "@/services/admin";
import { useSessionStore } from "@/stores";

/** Keeps signed-out visitors away from admin screens. Demo-grade only: there is no server to enforce it. */
export function AdminGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const hydrated = useSessionStore((state) => state.hydrated);
  const allowed = useSessionStore((state) => isAdminSessionActive(state.value.adminExpiresAt));

  useEffect(() => {
    if (hydrated && !allowed) router.replace("/admin/login");
  }, [hydrated, allowed, router]);

  if (!hydrated || !allowed) {
    return <div role="status" className="grid min-h-dvh place-items-center bg-muted text-sm text-muted-foreground">Checking your session…</div>;
  }
  return children;
}
