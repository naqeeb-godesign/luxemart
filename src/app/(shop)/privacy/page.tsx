import type { Metadata } from "next";
import { PolicyPage } from "@/components/storefront/policy-page";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy policy"
      intro="Placeholder text for a demonstration store. Have a solicitor review it before trading."
      sections={[
        { title: "In this demo", body: <p>Anything you type stays in this browser&rsquo;s local storage. Nothing is sent to a server, and clearing your browser data removes it.</p> },
        { title: "What we would collect", body: <p>A live store would collect your name, contact details, delivery address and order history, so that it could fulfil your order.</p> },
        { title: "How long we would keep it", body: <p>Order records would be kept for six years to meet UK tax rules. Marketing details would be kept until you unsubscribe.</p> },
        { title: "Your rights", body: <p>Under UK GDPR you can ask to see, correct, move or delete your personal data. You can also complain to the Information Commissioner&rsquo;s Office.</p> },
      ]}
    />
  );
}
