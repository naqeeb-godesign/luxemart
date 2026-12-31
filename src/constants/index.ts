import type {
  CurrencyCode,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  ProductBadge,
  ShippingMethod,
} from "@/types";

export const STORAGE_PREFIX = "luxemart:v1:";

/** Demo-only credentials. These ship in the client bundle and protect nothing real. */
export const DEMO_ADMIN = {
  name: "Store Administrator",
  email: "admin@luxemart.com",
  password: "Admin123!",
} as const;
export const ADMIN_SESSION_HOURS = 12;
export const DEMO_CUSTOMER_EMAIL = "charlotte.hughes@example.com";

export const MAX_LINE_QUANTITY = 10;
export const PRODUCTS_PER_PAGE = 12;
export const ADMIN_ROWS_PER_PAGE = 12;

export const CURRENCIES: CurrencyCode[] = ["GBP", "EUR", "USD"];
export const PRODUCT_BADGES: ProductBadge[] = ["New", "Bestseller", "Limited"];

export const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "refunded",
];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pending",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  refunded: "Refunded",
};

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  paid: "Paid",
  pending: "Payment pending",
  refunded: "Refunded",
};

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  card: "Debit or credit card",
  "apple-pay": "Apple Pay",
  "google-pay": "Google Pay",
};

export const SHIPPING_METHODS: Record<ShippingMethod, { label: string; estimate: string }> = {
  standard: { label: "Standard delivery", estimate: "3 to 5 working days" },
  express: { label: "Express delivery", estimate: "Next working day, order by 2pm" },
};

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "bestselling", label: "Best selling" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "name", label: "Name, A to Z" },
] as const;
export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

export const PRICE_RANGES = [
  { value: "0-50", label: "Under £50", min: 0, max: 50 },
  { value: "50-150", label: "£50 to £150", min: 50, max: 150 },
  { value: "150-300", label: "£150 to £300", min: 150, max: 300 },
  { value: "300-1000", label: "£300 to £1,000", min: 300, max: 1000 },
  { value: "1000-", label: "£1,000 and over", min: 1000, max: Infinity },
] as const;

export const HELP_LINKS = [
  { href: "/contact", label: "Contact us" },
  { href: "/shipping", label: "Delivery" },
  { href: "/returns", label: "Returns" },
  { href: "/orders", label: "Track an order" },
];
export const COMPANY_LINKS = [
  { href: "/about", label: "Our story" },
  { href: "/account", label: "My account" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms and conditions" },
];
