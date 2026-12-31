import type { Metadata } from "next";
import { OrdersView } from "@/components/storefront/account/orders-view";

export const metadata: Metadata = { title: "Your orders" };

export default function Page() {
  return <OrdersView />;
}
