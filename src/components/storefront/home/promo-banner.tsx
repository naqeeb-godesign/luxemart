"use client";

import Link from "next/link";
import { SmartImage } from "@/components/shared/smart-image";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/hooks/use-store";

export function PromoBanner() {
  const { promoBanner } = useSettings();
  if (!promoBanner.enabled) return null;
  return (
    <section className="relative isolate overflow-hidden">
      <SmartImage src="/images/editorial/silk-gold.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="container-page py-24 lg:py-36">
        <div className="mx-auto max-w-xl bg-white px-7 py-12 text-center sm:px-14 sm:py-16">
          <h2 className="display text-3xl sm:text-4xl">{promoBanner.title}</h2>
          <p className="mt-5 text-muted-foreground">{promoBanner.text}</p>
          <Button asChild className="mt-8" size="lg"><Link href={promoBanner.linkHref}>{promoBanner.linkLabel}</Link></Button>
        </div>
      </div>
    </section>
  );
}

const STORIES = [
  { image: "watch-drive", title: "Time, well kept", text: "Slim dials, automatic movements and straps that soften.", href: "/categories/watches", label: "Shop watches" },
  { image: "gift-light", title: "Presents, sorted", text: "Candles, throws and small treasures, ready to give.", href: "/categories/gifts-home", label: "Shop gifts" },
];

export function StoryPair() {
  return (
    <section className="container-page grid gap-x-6 gap-y-14 pb-20 sm:grid-cols-2 lg:pb-28">
      {STORIES.map((story) => (
        <article key={story.href} className="group relative rise-in">
          <div className="relative aspect-4/5 overflow-hidden lg:aspect-square">
            <SmartImage src={`/images/editorial/${story.image}.jpg`} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-105" />
          </div>
          <h2 className="display mt-6 text-3xl">{story.title}</h2>
          <p className="mt-2 text-muted-foreground">{story.text}</p>
          <Link href={story.href} className="link-line mt-4 inline-block text-sm after:absolute after:inset-0">{story.label}</Link>
        </article>
      ))}
    </section>
  );
}
