import type { Metadata } from "next";
import { CustomerDetail } from "@/components/admin/customers/customers-view";

export const metadata: Metadata = { title: "Customer" };

export default async function Page({ params }: PageProps<"/admin/customers/[id]">) {
  const { id } = await params;
  return <CustomerDetail id={id} />;
}
