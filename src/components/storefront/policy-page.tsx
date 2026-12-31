import type { ReactNode } from "react";
import { PageHeading } from "./page-heading";

export interface PolicySection {
  title: string;
  body: ReactNode;
}

export function PolicyPage({ title, intro, sections }: { title: string; intro: string; sections: PolicySection[] }) {
  return (
    <>
      <PageHeading title={title} text={intro} />
      <div className="container-page pb-24">
        {sections.map((section) => (
          <section key={section.title} className="grid gap-3 border-t py-9 lg:grid-cols-[1fr_2fr]">
            <h2 className="font-serif text-2xl">{section.title}</h2>
            <div className="max-w-prose space-y-4 leading-relaxed text-muted-foreground">{section.body}</div>
          </section>
        ))}
      </div>
    </>
  );
}
