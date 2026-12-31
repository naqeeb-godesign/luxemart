"use client";

import { useState, type ReactNode } from "react";
import { AdminGuard } from "./admin-guard";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

export function AdminShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <AdminGuard>
      <div className="flex min-h-dvh bg-muted print:bg-white">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
        <div className="min-w-0 flex-1">
          <Topbar />
          <main className="mx-auto max-w-[90rem] px-4 py-8 sm:px-8 print:p-0">{children}</main>
        </div>
      </div>
    </AdminGuard>
  );
}
