export interface Entity {
  id: string;
}

/* Catalogue ------------------------------------------------------------- */

export type PublishStatus = "active" | "draft";
export type ProductBadge = "New" | "Bestseller" | "Limited";

export interface ProductVariant extends Entity {
  name: string;
  sku: string;
  /** Added to the product price (and sale price) when this variant is chosen. */
  priceAdjustment: number;
  stock: number;
}

export interface Specification {
  label: string;
  value: string;
}

export interface Product extends Entity {
  name: string;
  slug: string;
  sku: string;
  brand: string;
  categoryId: string;
  description: string;
  price: number;
  salePrice: number | null;
  images: string[];
  /** Used only when the product has no variants. */
  stock: number;
  /** What the variants represent, e.g. "Size" or "Colour". */
  variantLabel: string;
  variants: ProductVariant[];
  specifications: Specification[];
  featured: boolean;
  badge: ProductBadge | null;
  status: PublishStatus;
  seoTitle: string;
  seoDescription: string;
  unitsSold: number;
  createdAt: string;
}

export interface Category extends Entity {
  name: string;
  slug: string;
  description: string;
  image: string;
  status: PublishStatus;
}

export interface Review extends Entity {
  productId: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
}

/* Customers and orders --------------------------------------------------- */

export interface Address {
  line1: string;
  line2: string;
  city: string;
  county: string;
  postcode: string;
}

export interface ContactDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface Customer extends Entity, ContactDetails {
  address: Address;
  createdAt: string;
}

export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";
export type PaymentStatus = "paid" | "pending" | "refunded";
export type PaymentMethod = "card" | "apple-pay" | "google-pay";
export type ShippingMethod = "standard" | "express";

export interface OrderItem {
  productId: string;
  variantId: string | null;
  name: string;
  variantName: string | null;
  sku: string;
  image: string;
  price: number;
  quantity: number;
}

export interface OrderNote extends Entity {
  text: string;
  createdAt: string;
}

export interface OrderTotals {
  subtotal: number;
  discount: number;
  shipping: number;
  vat: number;
  total: number;
}

export interface Order extends Entity, OrderTotals {
  number: string;
  customerId: string;
  contact: ContactDetails;
  address: Address;
  items: OrderItem[];
  discountCode: string | null;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  trackingNumber: string;
  notes: OrderNote[];
  createdAt: string;
}

/* Shopping --------------------------------------------------------------- */

export interface CartLine {
  productId: string;
  variantId: string | null;
  quantity: number;
}

export interface Cart {
  lines: CartLine[];
  discountCode: string | null;
  shippingMethod: ShippingMethod;
}

export type DiscountType = "percentage" | "fixed";

export interface Discount extends Entity {
  code: string;
  type: DiscountType;
  value: number;
  minimumPurchase: number;
  expiresAt: string | null;
  enabled: boolean;
}

/* Settings and sessions -------------------------------------------------- */

export type CurrencyCode = "GBP" | "EUR" | "USD";

export interface StoreSettings {
  storeName: string;
  tagline: string;
  logo: string;
  email: string;
  phone: string;
  address: string;
  currency: CurrencyCode;
  standardShippingRate: number;
  expressShippingRate: number;
  freeShippingThreshold: number;
  taxRate: number;
  pricesIncludeTax: boolean;
  lowStockThreshold: number;
  social: { instagram: string; facebook: string; pinterest: string; tiktok: string };
  announcements: string[];
  promoBanner: { enabled: boolean; title: string; text: string; linkLabel: string; linkHref: string };
}

export interface Sessions {
  customerId: string | null;
  /** ISO timestamp at which the admin session lapses, or null when signed out. */
  adminExpiresAt: string | null;
}
