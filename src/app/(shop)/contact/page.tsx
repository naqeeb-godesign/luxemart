import type { Metadata } from "next";
import { ContactDetails, ContactForm } from "@/components/storefront/contact-form";
import { PageHeading } from "@/components/storefront/page-heading";

export const metadata: Metadata = { title: "Contact us" };

export default function ContactPage() {
  return (
    <>
      <PageHeading title="We'd love to help" text="Questions about sizing, scent or a gift you can't quite decide on? Ask away." />
      <div className="container-page grid gap-14 pb-24 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
        <ContactDetails />
        <ContactForm />
      </div>
    </>
  );
}
