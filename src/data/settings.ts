import type { StoreSettings } from "@/types";

export const DEFAULT_SETTINGS: StoreSettings = {
  storeName: "LuxeMart",
  tagline: "Fine jewellery, perfume and watches",
  logo: "",
  email: "hello@luxemart.example",
  phone: "020 7946 0182",
  address: "18 Marlowe Row, London W1S 0AA",
  currency: "GBP",
  standardShippingRate: 3.95,
  expressShippingRate: 6.95,
  freeShippingThreshold: 50,
  taxRate: 20,
  pricesIncludeTax: true,
  lowStockThreshold: 5,
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    pinterest: "https://www.pinterest.co.uk/",
    tiktok: "https://www.tiktok.com/",
  },
  announcements: [
    "Free standard UK delivery on orders over £50",
    "10% off your first order with WELCOME10",
    "Returns accepted within 30 days",
  ],
  promoBanner: {
    enabled: true,
    title: "Ten per cent, with our compliments",
    text: "Use code WELCOME10 at checkout on your first order of £50 or more.",
    linkLabel: "Shop the collection",
    linkHref: "/products",
  },
};
