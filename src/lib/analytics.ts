import { ORDER_STATUSES } from "@/constants";
import type { Category, Customer, Order, OrderStatus, Product } from "@/types";
import { getStock } from "./products";
import { round } from "./pricing";

const DAY = 86_400_000;

/** Cancelled and refunded orders don't count towards sales. */
export const countsAsSale = (order: Order) =>
  order.status !== "cancelled" && order.status !== "refunded";

export const sumRevenue = (orders: Order[]) =>
  round(orders.filter(countsAsSale).reduce((sum, order) => sum + order.total, 0));

export interface TrendPoint {
  label: string;
  revenue: number;
  orders: number;
}

/** Splits the last `days` into equal buckets and totals each one. */
export function getTrend(orders: Order[], days: number, now: number): TrendPoint[] {
  const bucketDays = days <= 30 ? 1 : 7;
  const count = Math.ceil(days / bucketDays);
  const endOfToday = new Date(now).setHours(23, 59, 59, 999);
  return Array.from({ length: count }, (_, index) => {
    const end = endOfToday - (count - 1 - index) * bucketDays * DAY;
    const start = end - bucketDays * DAY;
    const inBucket = orders.filter((order) => {
      const placed = new Date(order.createdAt).getTime();
      return placed > start && placed <= end && countsAsSale(order);
    });
    return {
      label: new Date(bucketDays === 1 ? end : start + 1).toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
      revenue: sumRevenue(inBucket),
      orders: inBucket.length,
    };
  });
}

export function getStatusCounts(orders: Order[]): { status: OrderStatus; count: number }[] {
  return ORDER_STATUSES.map((status) => ({
    status,
    count: orders.filter((order) => order.status === status).length,
  }));
}

export interface ProductSales {
  productId: string;
  name: string;
  image: string;
  units: number;
  revenue: number;
}

export function getProductSales(orders: Order[]): ProductSales[] {
  const sales = new Map<string, ProductSales>();
  for (const item of orders.filter(countsAsSale).flatMap((order) => order.items)) {
    const entry = sales.get(item.productId) ?? {
      productId: item.productId,
      name: item.name,
      image: item.image,
      units: 0,
      revenue: 0,
    };
    entry.units += item.quantity;
    entry.revenue = round(entry.revenue + item.price * item.quantity);
    sales.set(item.productId, entry);
  }
  return [...sales.values()].sort((a, b) => b.revenue - a.revenue);
}

export function getCategorySales(orders: Order[], products: Product[], categories: Category[]) {
  const categoryOf = new Map(products.map((product) => [product.id, product.categoryId]));
  const totals = new Map<string, number>();
  for (const sale of getProductSales(orders)) {
    const id = categoryOf.get(sale.productId) ?? "removed";
    totals.set(id, round((totals.get(id) ?? 0) + sale.revenue));
  }
  const rows = categories.map((c) => ({ name: c.name, revenue: totals.get(c.id) ?? 0 }));
  const removed = totals.get("removed");
  if (removed) rows.push({ name: "Removed products", revenue: removed });
  return rows.sort((a, b) => b.revenue - a.revenue);
}

export interface StockRow {
  id: string;
  productId: string;
  variantId: string | null;
  categoryId: string;
  name: string;
  variantName: string | null;
  sku: string;
  image: string;
  stock: number;
}

/** One row per sellable unit: each variant, or the product itself. */
export function getStockRows(products: Product[]): StockRow[] {
  return products.flatMap((product): StockRow[] => {
    const shared = {
      productId: product.id,
      name: product.name,
      image: product.images[0],
      categoryId: product.categoryId,
    };
    if (!product.variants.length) {
      return [{ ...shared, id: product.id, variantId: null, variantName: null, sku: product.sku, stock: getStock(product) }];
    }
    return product.variants.map((v) => ({
      ...shared,
      id: v.id,
      variantId: v.id,
      variantName: v.name,
      sku: v.sku,
      stock: v.stock,
    }));
  });
}

export function getCustomerStats(customerId: string, orders: Order[]) {
  const own = orders.filter((order) => order.customerId === customerId);
  return { orders: own, orderCount: own.length, totalSpent: sumRevenue(own) };
}

export interface Activity {
  id: string;
  text: string;
  href: string;
  createdAt: string;
}

export function getActivity(orders: Order[], customers: Customer[], limit = 7): Activity[] {
  const events: Activity[] = [
    ...orders.map((order) => ({
      id: order.id,
      text: `${order.contact.firstName} ${order.contact.lastName} placed order ${order.number}`,
      href: `/admin/orders/${order.id}`,
      createdAt: order.createdAt,
    })),
    ...customers.map((customer) => ({
      id: customer.id,
      text: `${customer.firstName} ${customer.lastName} became a customer`,
      href: `/admin/customers/${customer.id}`,
      createdAt: customer.createdAt,
    })),
  ];
  return events.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit);
}
