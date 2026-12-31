import type { Metadata } from "next";
import { ConfirmationView } from "@/components/storefront/checkout/confirmation-view";

export const metadata: Metadata = { title: "Order confirmed" };

export default async function ConfirmationPage({ params }: PageProps<"/order-confirmation/[id]">) {
  const { id } = await params;
  return <ConfirmationView id={id} />;
}
