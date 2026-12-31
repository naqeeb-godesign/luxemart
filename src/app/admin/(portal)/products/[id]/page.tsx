import type { Metadata } from "next";
import { EditProduct } from "@/components/admin/products/edit-product";

export const metadata: Metadata = { title: "Edit product" };

export default async function Page({ params }: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  return <EditProduct id={id} />;
}
