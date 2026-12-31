import Link from "next/link";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {item.href ? <Link href={item.href} className="py-1 hover:text-charcoal">{item.label}</Link> : <span aria-current="page" className="text-charcoal">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
