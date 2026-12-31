import type { Metadata } from "next";
import { PolicyPage } from "@/components/storefront/policy-page";

export const metadata: Metadata = { title: "Returns" };

export default function ReturnsPage() {
  return (
    <PolicyPage
      title="Returns"
      intro="Changed your mind? You have 30 days from delivery to send it back."
      sections={[
        { title: "What we need", body: <p>Items should be unused, with their tags and original box. Keep your order number to hand.</p> },
        { title: "What can't come back", body: <p>For hygiene reasons we can&rsquo;t accept opened perfume, skincare or make-up, or pierced earrings that have been worn. This doesn&rsquo;t affect your rights if something is faulty.</p> },
        { title: "How to return", body: <ol className="list-decimal space-y-2 pl-5"><li>Contact us with your order number.</li><li>We&rsquo;ll send you a returns label.</li><li>Drop the parcel at your nearest collection point.</li></ol> },
        { title: "Refunds", body: <p>We refund the original payment method within five working days of receiving your return. The delivery charge is refunded if you return the whole order within 14 days.</p> },
        { title: "Faulty items", body: <p>If something arrives damaged or develops a fault, we&rsquo;ll repair it, replace it or refund you, in line with the Consumer Rights Act 2015.</p> },
      ]}
    />
  );
}
