import { ORDER_STATUS_LABELS, PAYMENT_STATUS_LABELS } from "@/constants";
import { cn } from "@/lib/utils";
import type { OrderStatus, PaymentStatus } from "@/types";

const TONES = {
  neutral: "bg-ivory text-charcoal [&>i]:bg-charcoal/40",
  gold: "bg-gold/20 text-[#5d4826] [&>i]:bg-gold-deep",
  dark: "bg-charcoal text-white [&>i]:bg-gold",
  green: "bg-[#e6eee6] text-[#2c5136] [&>i]:bg-[#4a7d57]",
  red: "bg-[#f6e6e3] text-[#8a2a22] [&>i]:bg-[#a3312a]",
} as const;
export type Tone = keyof typeof TONES;

export function StatusPill({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium whitespace-nowrap", TONES[tone])}>
      <i className="size-1.5 rounded-full" aria-hidden />
      {children}
    </span>
  );
}

const ORDER_TONES: Record<OrderStatus, Tone> = {
  pending: "gold",
  processing: "neutral",
  shipped: "dark",
  delivered: "green",
  cancelled: "red",
  refunded: "red",
};
const PAYMENT_TONES: Record<PaymentStatus, Tone> = { paid: "green", pending: "gold", refunded: "red" };

export const OrderStatusBadge = ({ status }: { status: OrderStatus }) => (
  <StatusPill tone={ORDER_TONES[status]}>{ORDER_STATUS_LABELS[status]}</StatusPill>
);
export const PaymentStatusBadge = ({ status }: { status: PaymentStatus }) => (
  <StatusPill tone={PAYMENT_TONES[status]}>{PAYMENT_STATUS_LABELS[status]}</StatusPill>
);
