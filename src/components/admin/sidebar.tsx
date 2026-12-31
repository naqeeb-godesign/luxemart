"use client";

import { ChevronsLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/shared/logo";
import { cn } from "@/lib/utils";
import { ADMIN_LINKS, isCurrent } from "./navigation";

const itemClass = "flex min-h-11 items-center gap-3.5 border-l-2 border-transparent px-5 text-sm text-ivory/70 transition-colors hover:bg-white/5 hover:text-ivory aria-[current=page]:border-gold aria-[current=page]:bg-white/8 aria-[current=page]:text-white";

export function SidebarNav({ collapsed = false, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <>
      <nav aria-label="Admin" className="flex-1 overflow-y-auto py-4">
        <ul>
          {ADMIN_LINKS.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link href={href} onClick={onNavigate} title={collapsed ? label : undefined} aria-current={isCurrent(href, pathname) ? "page" : undefined} className={itemClass}>
                <Icon className="size-4.5 shrink-0" strokeWidth={1.5} />
                <span className={cn(collapsed && "sr-only")}>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link href="/" onClick={onNavigate} className={itemClass} title={collapsed ? "View store" : undefined}>
        <ExternalLink className="size-4.5 shrink-0" strokeWidth={1.5} />
        <span className={cn(collapsed && "sr-only")}>View store</span>
      </Link>
    </>
  );
}

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <aside className={cn("no-print sticky top-0 flex h-dvh shrink-0 flex-col bg-charcoal pb-3 text-ivory transition-[width] duration-300 max-lg:hidden", collapsed ? "w-16" : "w-60")}>
      <div className="flex h-16 items-center border-b border-white/10 px-5">
        {collapsed ? <span aria-hidden className="size-2 rotate-45 bg-gold" /> : <Logo href="/admin" className="truncate text-xl" />}
      </div>
      <SidebarNav collapsed={collapsed} />
      <button type="button" onClick={onToggle} aria-expanded={!collapsed} className={itemClass}>
        <ChevronsLeft className={cn("size-4.5 shrink-0 transition-transform", collapsed && "rotate-180")} strokeWidth={1.5} />
        <span className={cn(collapsed && "sr-only")}>Collapse</span>
        {collapsed && <span className="sr-only">menu. Press to expand</span>}
      </button>
    </aside>
  );
}
