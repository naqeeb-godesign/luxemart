import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AdminPageHeaderProps {
  title: string;
  parent?: { label: string; href: string };
  actions?: ReactNode;
  detail?: ReactNode;
}

export function AdminPageHeader({ title, parent, actions, detail }: AdminPageHeaderProps) {
  const isHome = title === "Dashboard";
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        {!isHome && (
          <nav aria-label="Breadcrumb" className="no-print mb-1.5">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <li><Link href="/admin" className="py-1 hover:text-charcoal">Dashboard</Link></li>
              {parent && <li className="flex items-center gap-2"><span aria-hidden>/</span><Link href={parent.href} className="py-1 hover:text-charcoal">{parent.label}</Link></li>}
              <li className="flex items-center gap-2"><span aria-hidden>/</span><span aria-current="page" className="text-charcoal">{title}</span></li>
            </ol>
          </nav>
        )}
        <h1 className="font-serif text-3xl">{title}</h1>
        {detail && <div className="mt-2 text-sm text-muted-foreground">{detail}</div>}
      </div>
      {actions && <div className="no-print flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}

export function Panel({ title, action, children, className }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("min-w-0 border bg-white p-5 sm:p-6", className)}>
      {title && <div className="mb-5 flex items-center justify-between gap-4"><h2 className="font-medium">{title}</h2>{action}</div>}
      {children}
    </section>
  );
}
