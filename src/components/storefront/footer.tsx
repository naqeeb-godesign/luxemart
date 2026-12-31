"use client";

import Link from "next/link";
import { COMPANY_LINKS, HELP_LINKS } from "@/constants";
import { useCatalogue, useSettings } from "@/hooks/use-store";

function LinkColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-serif text-lg">{title}</h2>
      <ul className="mt-4 space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="inline-block py-1.5 text-sm text-ivory/70 transition-colors hover:text-gold">{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const settings = useSettings();
  const { categories } = useCatalogue();
  const social = Object.entries(settings.social).filter(([, url]) => url);
  return (
    <footer className="overflow-hidden bg-charcoal text-ivory">
      <div className="container-page grid gap-12 pt-20 pb-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <p className="display max-w-xs text-2xl">{settings.tagline}</p>
          <address className="mt-6 space-y-1 text-sm text-ivory/70 not-italic">
            <p>{settings.address}</p>
            <p><a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="inline-block py-1 hover:text-gold">{settings.phone}</a></p>
            <p><a href={`mailto:${settings.email}`} className="inline-block py-1 hover:text-gold">{settings.email}</a></p>
          </address>
          <ul className="mt-5 flex flex-wrap gap-x-5">
            {social.map(([name, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noreferrer" className="inline-block py-1.5 text-sm text-ivory/70 capitalize hover:text-gold">{name === "tiktok" ? "TikTok" : name}</a>
              </li>
            ))}
          </ul>
        </div>
        <LinkColumn title="Shop" links={categories.map((c) => ({ href: `/categories/${c.slug}`, label: c.name }))} />
        <LinkColumn title="Help" links={HELP_LINKS} />
        <LinkColumn title="The company" links={COMPANY_LINKS} />
      </div>
      <div className="container-page flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/10 py-6 text-sm text-ivory/60">
        <p>&copy; {settings.storeName}. A demonstration store: no real orders or payments are taken.</p>
        <Link href="/admin" className="hover:text-gold">Store admin</Link>
      </div>
      {/* Sized by its own viewBox, so any store name fills the width exactly. */}
      <svg viewBox="0 0 1000 170" aria-hidden className="container-page block text-gold">
        <text x="0" y="188" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="currentColor" fontSize="232" className="font-serif">{settings.storeName}</text>
      </svg>
    </footer>
  );
}
