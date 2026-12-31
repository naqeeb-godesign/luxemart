"use client";

import Link from "next/link";
import { useSettings } from "@/hooks/use-store";
import { cn } from "@/lib/utils";

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  const { storeName, logo } = useSettings();
  return (
    <Link href={href} className={cn("font-serif text-[1.7rem] leading-none tracking-[0.06em]", className)}>
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element -- uploaded logos have unknown dimensions
        <img src={logo} alt={storeName} className="h-9 w-auto max-w-48 object-contain" />
      ) : (
        storeName
      )}
    </Link>
  );
}
