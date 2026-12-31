"use client";

import { Heart, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/shared/logo";
import { useCartDrawer } from "@/hooks/use-cart-drawer";
import { useCart, useCatalogue } from "@/hooks/use-store";
import { plural } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useWishlistStore } from "@/stores";
import { MobileMenu } from "./mobile-menu";
import { SearchDialog } from "./search-dialog";

const icon = "relative grid size-11 place-items-center transition-colors hover:text-gold-deep";

function Count({ value }: { value: number }) {
  if (!value) return null;
  return (
    <span aria-hidden className="absolute top-1 right-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-charcoal px-1 text-[10px] font-medium text-white tabular-nums">
      {value}
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const { categories } = useCatalogue();
  const { count } = useCart();
  const saved = useWishlistStore((state) => state.value.productIds.length);
  const openCart = useCartDrawer((state) => state.setOpen);
  const links = [
    { href: "/products", label: "Shop all" },
    ...categories.map((c) => ({ href: `/categories/${c.slug}`, label: c.name })),
  ];

  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur-sm">
      <div className="container-page grid h-18 grid-cols-[1fr_auto_1fr] items-center">
        <div className="flex items-center max-lg:-ml-3">
          <MobileMenu />
          <SearchDialog />
        </div>
        <Logo className="max-sm:text-2xl" />
        <div className="-mr-3 flex items-center justify-end">
          <Link href="/account" className={cn(icon, "max-sm:hidden")} aria-label="My account">
            <User className="size-5" strokeWidth={1.4} />
          </Link>
          <Link href="/wishlist" className={icon} aria-label={`Wishlist, ${plural(saved, "item")}`}>
            <Heart className="size-5" strokeWidth={1.4} />
            <Count value={saved} />
          </Link>
          <button type="button" className={icon} onClick={() => openCart(true)} aria-label={`Open bag, ${plural(count, "item")}`}>
            <ShoppingBag className="size-5" strokeWidth={1.4} />
            <Count value={count} />
          </button>
        </div>
      </div>
      <nav aria-label="Main" className="container-page max-lg:hidden">
        <ul className="flex flex-wrap justify-center gap-x-9">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="block border-b border-transparent pt-1 pb-3.5 text-sm transition-colors hover:border-gold aria-[current=page]:border-charcoal"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
