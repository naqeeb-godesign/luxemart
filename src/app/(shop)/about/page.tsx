import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Our story" };

const BELIEFS = [
  { title: "Fewer, better things", text: "We would sooner stock one hoop we love than twelve we don't mind." },
  { title: "Plain speaking", text: "Every page tells you what a piece is made of, how big it is and how to look after it." },
  { title: "A proper welcome", text: "Orders are wrapped with care, and questions are answered by a person." },
];

export default function AboutPage() {
  return (
    <>
      <section className="grid bg-charcoal text-ivory lg:grid-cols-2">
        <div className="flex flex-col justify-center px-[clamp(1.25rem,4vw,4rem)] py-20 lg:py-32">
          <h1 className="display text-5xl lg:text-7xl">A small shop with <em className="text-gold">high standards</em></h1>
          <p className="mt-7 max-w-md text-lg text-ivory/75">We started with one question: why is it so hard to find beautiful things that also last?</p>
        </div>
        <div className="relative min-h-96"><Image src="/images/editorial/boutique-dark.jpg" alt="A chandelier glowing over a dark, planted room" fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /></div>
      </section>
      <section className="container-page grid gap-12 py-20 lg:grid-cols-2 lg:gap-24 lg:py-28">
        <div className="relative aspect-4/5"><Image src="/images/editorial/home-vases.jpg" alt="Two stoneware vases on softly lit linen" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /></div>
        <div className="self-center">
          <h2 className="display text-4xl">Chosen slowly</h2>
          <div className="mt-6 max-w-prose space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>Everything here is worn, carried, lit or sprayed by us before it reaches you. If a clasp sticks or a scent fades by noon, it goes back.</p>
            <p>That takes longer. It also means the shelves are short, and that we can tell you something true about every piece on them.</p>
          </div>
        </div>
      </section>
      <section className="bg-ivory">
        <div className="container-page grid gap-10 py-20 md:grid-cols-3">
          {BELIEFS.map((belief) => <div key={belief.title} className="border-t border-gold pt-6"><h2 className="font-serif text-2xl">{belief.title}</h2><p className="mt-3 text-muted-foreground">{belief.text}</p></div>)}
        </div>
        <div className="pb-20 text-center"><Button asChild size="lg"><Link href="/products">See the collection</Link></Button></div>
      </section>
    </>
  );
}
