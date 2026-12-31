"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { HELP_LINKS } from "@/constants";
import { useCatalogue } from "@/hooks/use-store";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { categories } = useCatalogue();
  const close = () => setOpen(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="grid size-11 place-items-center lg:hidden" aria-label="Open menu">
        <Menu className="size-5.5" strokeWidth={1.4} />
      </SheetTrigger>
      <SheetContent side="left" className="w-full gap-0 overflow-y-auto p-7 sm:max-w-sm">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Shop by category and get help</SheetDescription>
        <nav aria-label="Mobile" className="mt-8">
          <ul>
            {[{ id: "all", name: "Shop all", slug: "" }, ...categories].map((category) => (
              <li key={category.id} className="border-b">
                <Link href={category.slug ? `/categories/${category.slug}` : "/products"} onClick={close} className="block py-4 font-serif text-2xl">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8">
            {[{ href: "/account", label: "My account" }, { href: "/about", label: "Our story" }, ...HELP_LINKS].map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={close} className="block py-2.5 text-muted-foreground">{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
