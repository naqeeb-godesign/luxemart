import type { Metadata } from "next";
import { AccountView } from "@/components/storefront/account/account-view";

export const metadata: Metadata = { title: "Your account" };

export default function Page() {
  return <AccountView />;
}
