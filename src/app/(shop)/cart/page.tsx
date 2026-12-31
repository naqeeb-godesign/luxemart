import type { Metadata } from "next";
import { CartView } from "@/components/storefront/checkout/cart-view";

export const metadata: Metadata = { title: "Your bag" };

export default function Page() {
  return <CartView />;
}
