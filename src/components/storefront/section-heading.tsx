import Link from "next/link";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  text?: string;
  link?: { href: string; label: string };
  className?: string;
}

export function SectionHeading({ title, text, link, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 lg:mb-14", className)}>
      <div>
        <h2 className="display text-4xl lg:text-5xl">{title}</h2>
        {text && <p className="mt-4 max-w-lg opacity-70">{text}</p>}
      </div>
      {link && <Link href={link.href} className="link-line text-sm">{link.label}</Link>}
    </div>
  );
}
