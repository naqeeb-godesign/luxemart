import { AdminShell } from "@/components/admin/admin-shell";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
