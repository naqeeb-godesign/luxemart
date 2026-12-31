import type { Discount, OrderTotals, ShippingMethod, StoreSettings } from "@/types";

export const round = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;

interface PricedLine {
  price: number;
  quantity: number;
}

export const sumLines = (lines: PricedLine[]) =>
  round(lines.reduce((sum, line) => sum + line.price * line.quantity, 0));

export function getDiscountAmount(discount: Discount | null, subtotal: number): number {
  if (!discount) return 0;
  const amount = discount.type === "percentage" ? (subtotal * discount.value) / 100 : discount.value;
  return round(Math.min(amount, subtotal));
}

type ShippingRates = Pick<
  StoreSettings,
  "standardShippingRate" | "expressShippingRate" | "freeShippingThreshold"
>;

export function getShippingCost(method: ShippingMethod, spend: number, rates: ShippingRates): number {
  if (method === "express") return rates.expressShippingRate;
  return spend >= rates.freeShippingThreshold ? 0 : rates.standardShippingRate;
}

export function calculateTotals(
  lines: PricedLine[],
  discount: Discount | null,
  shippingMethod: ShippingMethod,
  settings: ShippingRates & Pick<StoreSettings, "taxRate" | "pricesIncludeTax">,
): OrderTotals {
  const subtotal = sumLines(lines);
  const discountAmount = getDiscountAmount(discount, subtotal);
  const spend = round(subtotal - discountAmount);
  const shipping = lines.length ? getShippingCost(shippingMethod, spend, settings) : 0;
  const beforeTax = spend + shipping;
  const rate = settings.taxRate / 100;
  const vat = round(settings.pricesIncludeTax ? beforeTax - beforeTax / (1 + rate) : beforeTax * rate);
  return {
    subtotal,
    discount: discountAmount,
    shipping,
    vat,
    total: round(settings.pricesIncludeTax ? beforeTax : beforeTax + vat),
  };
}

/** Returns why a discount cannot be used, or null when it is valid. */
export function getDiscountProblem(
  discount: Discount | undefined,
  subtotal: number,
  formatPrice: (value: number) => string,
): string | null {
  if (!discount || !discount.enabled) return "We don't recognise that code. Check the spelling and try again.";
  if (isExpired(discount)) return `${discount.code} has expired.`;
  if (subtotal < discount.minimumPurchase) {
    return `Spend ${formatPrice(discount.minimumPurchase)} or more to use ${discount.code}.`;
  }
  return null;
}

export function isExpired(discount: Discount): boolean {
  return discount.expiresAt !== null && new Date(discount.expiresAt).getTime() < Date.now();
}
