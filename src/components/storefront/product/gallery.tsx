"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { SmartImage } from "@/components/shared/smart-image";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/** Desktop: one large image over a two-column grid. Mobile: a swipeable strip. */
export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState<number | null>(null);
  const step = (by: number) => setActive((i) => (i === null ? i : (i + by + images.length) % images.length));
  const arrow = "absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center bg-white/85 hover:bg-white";
  return (
    <>
      <ul aria-label={`Images of ${name}`} className="grid grid-cols-2 gap-2 max-lg:flex max-lg:snap-x max-lg:snap-mandatory max-lg:gap-0 max-lg:overflow-x-auto max-lg:[scrollbar-width:none]">
        {images.map((src, i) => (
          <li key={i} className={cn("max-lg:w-full max-lg:shrink-0 max-lg:snap-center", (i === 0 || (i === images.length - 1 && i % 2 === 1)) && "col-span-2")}>
            <button type="button" onClick={() => setActive(i)} aria-label={`Enlarge image ${i + 1} of ${images.length}`} className={cn("relative block w-full overflow-hidden bg-ivory max-lg:aspect-4/5", i === 0 ? "aspect-5/6" : "aspect-square")}>
              <SmartImage src={src} alt={i === 0 ? name : ""} fill preload={i === 0} sizes="(min-width: 1024px) 55vw, 100vw" quality={i === 0 ? 85 : 75} className="object-cover" />
              <span aria-hidden className="absolute right-3 bottom-3 bg-white/90 px-2.5 py-1 text-xs tabular-nums lg:hidden">{i + 1} / {images.length}</span>
            </button>
          </li>
        ))}
      </ul>
      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent
          className="h-[92dvh] w-[94vw] border-0 p-0 sm:max-w-5xl"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") step(-1);
            if (e.key === "ArrowRight") step(1);
          }}
        >
          <DialogTitle className="sr-only">{name}</DialogTitle>
          <DialogDescription className="sr-only">Image {(active ?? 0) + 1} of {images.length}</DialogDescription>
          {active !== null && <SmartImage src={images[active]} alt={`${name}, image ${active + 1}`} fill sizes="94vw" quality={85} className="object-contain" />}
          {images.length > 1 && (
            <>
              <button type="button" className={cn(arrow, "left-0")} onClick={() => step(-1)} aria-label="Previous image"><ChevronLeft strokeWidth={1.4} /></button>
              <button type="button" className={cn(arrow, "right-0")} onClick={() => step(1)} aria-label="Next image"><ChevronRight strokeWidth={1.4} /></button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
