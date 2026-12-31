import { TESTIMONIALS } from "@/data/reviews";

export function Testimonials() {
  const [lead, ...others] = TESTIMONIALS;
  return (
    <section aria-label="What customers say" className="border-y">
      <div className="container-page grid gap-14 py-20 lg:grid-cols-[1.6fr_1fr] lg:gap-24 lg:py-28">
        <figure>
          <blockquote className="display text-3xl leading-snug sm:text-4xl lg:text-5xl lg:leading-[1.2]">&ldquo;{lead.quote}&rdquo;</blockquote>
          <figcaption className="mt-7 text-sm">{lead.name} <span className="text-muted-foreground">on the {lead.detail}</span></figcaption>
        </figure>
        <div className="space-y-10 self-end">
          {others.map((item) => (
            <figure key={item.name} className="border-t pt-6">
              <blockquote className="font-serif text-lg">&ldquo;{item.quote}&rdquo;</blockquote>
              <figcaption className="mt-3 text-sm">{item.name} <span className="text-muted-foreground">on {item.detail}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
