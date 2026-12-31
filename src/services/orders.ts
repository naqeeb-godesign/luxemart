import type { CheckoutValues } from "@/lib/validation/schemas";
import { formatPrice } from "@/lib/format";
import { calculateTotals, getDiscountProblem, sumLines } from "@/lib/pricing";
import { getStock, getVariantPrice, withStockChange } from "@/lib/products";
import { createId, delay } from "@/lib/utils";
import {
  EMPTY_CART,
  useCartStore,
  useCustomerStore,
  useDiscountStore,
  useOrderStore,
  useProductStore,
  useSessionStore,
  useSettingsStore,
} from "@/stores";
import type { CartLine, Customer, Order, OrderItem, OrderStatus } from "@/types";

const isClosed = (status: OrderStatus) => status === "cancelled" || status === "refunded";

const describe = (item: Pick<OrderItem, "name" | "variantName">) =>
  item.variantName ? `${item.name} (${item.variantName})` : item.name;

function toOrderItem(line: CartLine): OrderItem {
  const product = useProductStore.getState().items.find((p) => p.id === line.productId);
  const variant = product?.variants.find((v) => v.id === line.variantId) ?? null;
  const missingVariant = Boolean(product?.variants.length) !== Boolean(variant);
  if (!product || product.status !== "active" || missingVariant) {
    throw new Error("Something in your bag is no longer available. Review your bag and try again.");
  }
  const item: OrderItem = {
    productId: product.id,
    variantId: line.variantId,
    name: product.name,
    variantName: variant?.name ?? null,
    sku: variant?.sku ?? product.sku,
    image: product.images[0],
    price: getVariantPrice(product, variant).current,
    quantity: line.quantity,
  };
  const stock = getStock(product, line.variantId);
  if (stock < line.quantity) {
    throw new Error(
      stock ? `Only ${stock} of ${describe(item)} left. Update your bag to continue.` : `${describe(item)} has just sold out.`,
    );
  }
  return item;
}

function changeStock(items: OrderItem[], direction: 1 | -1) {
  for (const item of items) {
    const { items: products, update } = useProductStore.getState();
    const product = products.find((p) => p.id === item.productId);
    if (!product) continue;
    update(product.id, {
      ...withStockChange(product, item.variantId, item.quantity * direction),
      unitsSold: Math.max(0, product.unitsSold - item.quantity * direction),
    });
  }
}

/** Matches the customer by email, so guest orders join an existing record. */
function saveCustomer(values: Pick<CheckoutValues, "contact" | "address">): Customer {
  const store = useCustomerStore.getState();
  const email = values.contact.email.toLowerCase();
  const existing = store.items.find((customer) => customer.email === email);
  const details = { ...values.contact, email, address: values.address };
  if (existing) {
    store.update(existing.id, details);
    return { ...existing, ...details };
  }
  const customer: Customer = { id: createId("cust"), ...details, createdAt: new Date().toISOString() };
  store.add(customer);
  return customer;
}

function nextOrderNumber(orders: Order[]): string {
  const highest = Math.max(1000, ...orders.map((o) => Number(o.number.replace(/\D/g, "")) || 0));
  return `LM-${highest + 1}`;
}

/** Simulated checkout. No payment details are requested, sent or stored. */
export async function placeOrder(values: CheckoutValues): Promise<Order> {
  await delay(1400);
  const cart = useCartStore.getState().value;
  if (!cart.lines.length) throw new Error("Your bag is empty.");
  const settings = useSettingsStore.getState().value;
  const items = cart.lines.map(toOrderItem);
  const discount = useDiscountStore.getState().items.find((d) => d.code === cart.discountCode) ?? null;
  if (cart.discountCode) {
    const problem = getDiscountProblem(discount ?? undefined, sumLines(items), (v) => formatPrice(v, settings.currency));
    if (problem) throw new Error(problem);
  }

  const customer = saveCustomer(values);
  const order: Order = {
    id: createId("order"),
    number: nextOrderNumber(useOrderStore.getState().items),
    customerId: customer.id,
    contact: values.contact,
    address: values.address,
    items,
    ...calculateTotals(items, discount, values.shippingMethod, settings),
    discountCode: discount?.code ?? null,
    shippingMethod: values.shippingMethod,
    paymentMethod: values.paymentMethod,
    paymentStatus: "paid",
    status: "pending",
    trackingNumber: "",
    notes: [],
    createdAt: new Date().toISOString(),
  };
  useOrderStore.getState().add(order);
  changeStock(items, -1);
  useCartStore.getState().patch(EMPTY_CART);
  return order;
}

/** Cancelling or refunding returns stock; reopening an order takes it back out. */
export function updateOrderStatus(order: Order, status: OrderStatus) {
  if (order.status === status) return;
  const reopening = isClosed(order.status) && !isClosed(status);
  const closing = !isClosed(order.status) && isClosed(status);
  if (reopening) {
    const products = useProductStore.getState().items;
    const short = order.items.find((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product && getStock(product, item.variantId) < item.quantity;
    });
    if (short) throw new Error(`There isn't enough stock of ${describe(short)} to reopen this order.`);
    changeStock(order.items, -1);
  }
  if (closing) changeStock(order.items, 1);
  useOrderStore.getState().update(order.id, {
    status,
    paymentStatus: isClosed(status) ? "refunded" : reopening ? "paid" : order.paymentStatus,
  });
}

export function addOrderNote(order: Order, text: string) {
  const note = { id: createId("note"), text, createdAt: new Date().toISOString() };
  useOrderStore.getState().update(order.id, { notes: [note, ...order.notes] });
}

/** Demo sign-in: matches an email address and asks for no password. */
export async function signInCustomer(email: string): Promise<Customer> {
  await delay(500);
  const customer = useCustomerStore.getState().items.find((c) => c.email === email.toLowerCase());
  if (!customer) throw new Error("There's no demo account with that email. Create one below.");
  useSessionStore.getState().patch({ customerId: customer.id });
  return customer;
}

export async function registerCustomer(values: Omit<Customer, "id" | "createdAt">): Promise<void> {
  await delay(500);
  const email = values.email.toLowerCase();
  if (useCustomerStore.getState().items.some((c) => c.email === email)) {
    throw new Error("An account with that email already exists. Sign in instead.");
  }
  const customer: Customer = { ...values, email, id: createId("cust"), createdAt: new Date().toISOString() };
  useCustomerStore.getState().add(customer);
  useSessionStore.getState().patch({ customerId: customer.id });
}
