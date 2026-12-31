import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  text?: string;
  action?: ReactNode;
  className?: string;
  /** Set when this is the whole page, so the title becomes its main heading. */
  isPage?: boolean;
}

export function EmptyState({ icon: Icon, title, text, action, className, isPage }: EmptyStateProps) {
  const Title = isPage ? "h1" : "h2";
  return (
    <div className={cn("flex flex-col items-center px-6 py-20 text-center", className)}>
      {Icon && <Icon className="mb-5 size-8 text-gold" strokeWidth={1.25} aria-hidden />}
      <Title className="display text-2xl">{title}</Title>
      {text && <p className="mt-3 max-w-md text-muted-foreground">{text}</p>}
      {action && <div className="mt-7">{action}</div>}
    </div>
  );
}
