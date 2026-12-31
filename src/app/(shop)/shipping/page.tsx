import type { Metadata } from "next";
import { DeliveryRates } from "@/components/storefront/delivery-rates";
import { PolicyPage } from "@/components/storefront/policy-page";

export const metadata: Metadata = { title: "Delivery" };

export default function ShippingPage() {
  return (
    <PolicyPage
      title="Delivery"
      intro="We deliver to addresses across the United Kingdom."
      sections={[
        { title: "Rates and timings", body: <DeliveryRates /> },
        { title: "When we send it", body: <p>Orders placed before 2pm on a working day leave us that afternoon. Orders placed at the weekend or on a bank holiday leave on the next working day.</p> },
        { title: "Highlands and islands", body: <p>Allow up to two extra working days for the Scottish Highlands, Northern Ireland, the Isle of Man and the Channel Islands.</p> },
        { title: "Perfume", body: <p>Perfume contains alcohol, so it travels by road within the UK and can&rsquo;t be sent abroad.</p> },
        { title: "If something goes wrong", body: <p>Tell us within 14 days if a parcel is late, damaged or missing. We&rsquo;ll replace it or refund you.</p> },
      ]}
    />
  );
}
