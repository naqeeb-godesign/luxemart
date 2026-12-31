import { calculateTotals } from "@/lib/pricing";
import { getVariantPrice } from "@/lib/products";
import type { Customer, Order, OrderItem, OrderStatus, PaymentMethod } from "@/types";
import { createSeedCustomers } from "./customers";
import { createSeedDiscounts } from "./discounts";
import { SEED_PRODUCTS } from "./products";
import { createRandom } from "./random";
import { DEFAULT_SETTINGS } from "./settings";

const DAY = 86_400_000;
const ORDER_COUNT = 84;
const METHODS: PaymentMethod[] = ["card", "card", "apple-pay", "google-pay"];

type Random = ReturnType<typeof createRandom>;

function statusForAge(days: number, random: Random): OrderStatus {
  const roll = random.next();
  if (days < 2) return roll < 0.7 ? "pending" : "processing";
  if (days < 5) return roll < 0.45 ? "processing" : roll < 0.9 ? "shipped" : "cancelled";
  if (days < 9) return roll < 0.4 ? "shipped" : "delivered";
  return roll < 0.06 ? "cancelled" : roll < 0.12 ? "refunded" : "delivered";
}

function pickItems(random: Random): OrderItem[] {
  const products = SEED_PRODUCTS.filter((product) => product.status === "active");
  const items = new Map<string, OrderItem>();
  const count = random.pick([1, 1, 2, 2, 3]);
  while (items.size < count) {
    const product = random.pick(products);
    // High-value pieces sell less often than candles and creams.
    if (product.price > 600 && random.next() < 0.6) continue;
    const variant = product.variants.length ? random.pick(product.variants) : null;
    items.set(product.id, {
      productId: product.id,
      variantId: variant?.id ?? null,
      name: product.name,
      variantName: variant?.name ?? null,
      sku: variant?.sku ?? product.sku,
      image: product.images[0],
      price: getVariantPrice(product, variant).current,
      quantity: product.price < 60 ? random.int(1, 3) : 1,
    });
  }
  return [...items.values()];
}

function pickCustomer(customers: Customer[], placedAt: number, random: Random): Customer {
  const eligible = customers.filter((c) => new Date(c.createdAt).getTime() <= placedAt);
  return random.pick(eligible.length ? eligible : customers.slice(0, 1));
}

/** Builds roughly six months of orders, ending today, busier in recent weeks. */
export function createSeedOrders(): Order[] {
  const random = createRandom(20261);
  const now = Date.now();
  const customers = createSeedCustomers();
  const welcome = createSeedDiscounts()[0];

  return Array.from({ length: ORDER_COUNT }, (_, index) => {
    const days = Math.pow(index / ORDER_COUNT, 1.5) * 178 + random.next() * 0.8 + 0.05;
    const placedAt = now - days * DAY;
    const customer = pickCustomer(customers, placedAt, random);
    const items = pickItems(random);
    const status = statusForAge(days, random);
    const shippingMethod = random.next() < 0.3 ? ("express" as const) : ("standard" as const);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discount = random.next() < 0.2 && subtotal >= welcome.minimumPurchase ? welcome : null;
    const closed = status === "cancelled" || status === "refunded";
    const sent = status === "shipped" || status === "delivered" || status === "refunded";
    const sequence = 1000 + ORDER_COUNT - index;
    return {
      id: `order-${sequence}`,
      number: `LM-${sequence}`,
      customerId: customer.id,
      contact: {
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        phone: customer.phone,
      },
      address: customer.address,
      items,
      ...calculateTotals(items, discount, shippingMethod, DEFAULT_SETTINGS),
      discountCode: discount?.code ?? null,
      shippingMethod,
      paymentMethod: random.pick(METHODS),
      paymentStatus: closed ? "refunded" : status === "pending" && random.next() < 0.25 ? "pending" : "paid",
      status,
      trackingNumber: sent ? `RM${random.int(100000000, 999999999)}GB` : "",
      notes: [],
      createdAt: new Date(placedAt).toISOString(),
    } satisfies Order;
  });
}
