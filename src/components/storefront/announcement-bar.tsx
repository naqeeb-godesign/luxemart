"use client";

import { useSettings } from "@/hooks/use-store";

export function AnnouncementBar() {
  const { announcements } = useSettings();
  if (!announcements.length) return null;
  // Repeated so the strip is always wider than the screen and loops cleanly.
  const run = Array.from({ length: Math.ceil(9 / announcements.length) }, () => announcements).flat();
  return (
    <section aria-label="Store announcements" className="overflow-hidden bg-charcoal py-2.5 text-[13px] text-ivory">
      <ul className="sr-only">
        {announcements.map((text) => <li key={text}>{text}</li>)}
      </ul>
      <div aria-hidden className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((half) => (
          <div key={half} className="flex">
            {run.map((text, i) => (
              <span key={i} className="flex items-center whitespace-nowrap px-8">
                {text}
                <span className="ml-16 size-1 rotate-45 bg-gold" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
