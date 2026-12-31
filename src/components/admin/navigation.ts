import { Boxes, LayoutDashboard, Package, Percent, Settings, ShoppingCart, Tags, Users, type LucideIcon } from "lucide-react";

export interface AdminLink {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const ADMIN_LINKS: AdminLink[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/inventory", label: "Inventory", icon: Boxes },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/discounts", label: "Discounts", icon: Percent },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export const isCurrent = (href: string, pathname: string) =>
  href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
