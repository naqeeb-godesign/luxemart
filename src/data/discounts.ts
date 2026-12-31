import type { Discount } from "@/types";

const DAY = 86_400_000;

export function createSeedDiscounts(): Discount[] {
  const inDays = (days: number) => new Date(Date.now() + days * DAY).toISOString();
  return [
    { id: "disc-welcome", code: "WELCOME10", type: "percentage", value: 10, minimumPurchase: 50, expiresAt: null, enabled: true },
    { id: "disc-gift", code: "GIFT25", type: "fixed", value: 25, minimumPurchase: 200, expiresAt: inDays(90), enabled: true },
    { id: "disc-vip", code: "PRIVATE15", type: "percentage", value: 15, minimumPurchase: 300, expiresAt: inDays(30), enabled: true },
    { id: "disc-autumn", code: "AUTUMN20", type: "percentage", value: 20, minimumPurchase: 100, expiresAt: inDays(-30), enabled: true },
    { id: "disc-press", code: "PREVIEW5", type: "fixed", value: 5, minimumPurchase: 0, expiresAt: null, enabled: false },
  ];
}
