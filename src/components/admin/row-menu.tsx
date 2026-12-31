"use client";

import { MoreHorizontal } from "lucide-react";
import type { ReactNode } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function RowMenu({ label, children }: { label: string; children: ReactNode }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={`Actions for ${label}`} className="ml-auto grid size-11 place-items-center hover:bg-ivory"><MoreHorizontal className="size-4.5" /></DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44 [&_[role=menuitem]]:py-2.5">{children}</DropdownMenuContent>
    </DropdownMenu>
  );
}
