import type { Metadata } from "next";
import { PolicyPage } from "@/components/storefront/policy-page";

export const metadata: Metadata = { title: "Terms and conditions" };

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms and conditions"
      intro="Placeholder text for a demonstration store. Have a solicitor review it before trading."
      sections={[
        { title: "This is a demo", body: <p>Products, prices and brands are fictional. Placing an order doesn&rsquo;t create a contract, take a payment or lead to a delivery.</p> },
        { title: "Prices", body: <p>Prices are in pounds sterling. The bag and checkout show how VAT and delivery are charged before you place an order.</p> },
        { title: "Orders", body: <p>In a live store, a contract would be formed when the order is dispatched. We could decline an order if an item was out of stock or clearly mispriced.</p> },
        { title: "Cancelling", body: <p>UK customers buying online can usually cancel within 14 days of delivery. Our returns policy extends this to 30 days.</p> },
        { title: "Governing law", body: <p>These terms would be governed by the law of England and Wales.</p> },
      ]}
    />
  );
}
