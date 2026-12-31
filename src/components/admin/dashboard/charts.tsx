"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ORDER_STATUS_LABELS } from "@/constants";
import { useFormatPrice, useSettings } from "@/hooks/use-store";
import type { getCategorySales, getStatusCounts, TrendPoint } from "@/lib/analytics";
import { formatCompactPrice, plural } from "@/lib/format";
import { ChartCard } from "./chart-card";

// One hue per chart: identity comes from the axis labels, never from colour alone.
const GOLD = "#7d6340";
const CHARCOAL = "#171717";
const GRID = "#ece6dc";
const axis = { tickLine: false, axisLine: false, tick: { fill: "#66605a", fontSize: 12 } } as const;
const tooltip = {
  contentStyle: { border: "1px solid #e5ded3", borderRadius: 2, fontSize: 13, boxShadow: "none" },
  labelStyle: { color: "#66605a" },
  itemStyle: { color: CHARCOAL },
} as const;

export function RevenueChart({ data }: { data: TrendPoint[] }) {
  const format = useFormatPrice();
  const { currency } = useSettings();
  return (
    <ChartCard title="Revenue" summary={format(data.reduce((s, d) => s + d.revenue, 0))} headers={["Date", "Revenue"]} rows={data.map((d) => [d.label, format(d.revenue)])} className="xl:col-span-2">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="label" {...axis} minTickGap={36} />
          <YAxis {...axis} width={58} tickFormatter={(v: number) => formatCompactPrice(v, currency)} />
          <Tooltip {...tooltip} cursor={{ stroke: CHARCOAL, strokeWidth: 1 }} formatter={(v) => [format(Number(v)), "Revenue"]} />
          <Area dataKey="revenue" type="monotone" stroke={GOLD} strokeWidth={2} fill={GOLD} fillOpacity={0.12} activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }} isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function SalesChart({ data }: { data: TrendPoint[] }) {
  return (
    <ChartCard title="Sales" summary={plural(data.reduce((s, d) => s + d.orders, 0), "order")} headers={["Date", "Orders"]} rows={data.map((d) => [d.label, String(d.orders)])}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ left: 0, right: 0, top: 8 }}>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="label" {...axis} minTickGap={36} />
          <YAxis {...axis} width={28} allowDecimals={false} />
          <Tooltip {...tooltip} cursor={{ fill: "#f5f0e8" }} formatter={(v) => [String(v), "Orders"]} />
          <Bar dataKey="orders" fill={CHARCOAL} radius={[4, 4, 0, 0]} maxBarSize={18} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

function RankedBars({ data, color, name, formatValue }: { data: { label: string; value: number }[]; color: string; name: string; formatValue: (value: number) => string }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical" margin={{ left: 0, right: 64, top: 0, bottom: 0 }}>
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="label" {...axis} width={112} tick={{ fill: CHARCOAL, fontSize: 12 }} />
        <Tooltip {...tooltip} cursor={{ fill: "#f5f0e8" }} formatter={(v) => [formatValue(Number(v)), name]} />
        <Bar dataKey="value" fill={color} radius={[0, 4, 4, 0]} maxBarSize={16} isAnimationActive={false}>
          <LabelList dataKey="value" position="right" fill={CHARCOAL} fontSize={12} formatter={(v) => formatValue(Number(v))} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function StatusChart({ data }: { data: ReturnType<typeof getStatusCounts> }) {
  const rows = data.map((d) => ({ label: ORDER_STATUS_LABELS[d.status], value: d.count }));
  return (
    <ChartCard title="Orders by status" summary={plural(rows.reduce((s, d) => s + d.value, 0), "order")} headers={["Status", "Orders"]} rows={rows.map((r) => [r.label, String(r.value)])}>
      <RankedBars data={rows} color={CHARCOAL} name="Orders" formatValue={String} />
    </ChartCard>
  );
}

export function CategoryChart({ data }: { data: ReturnType<typeof getCategorySales> }) {
  const format = useFormatPrice();
  const { currency } = useSettings();
  const rows = data.map((d) => ({ label: d.name, value: d.revenue }));
  return (
    <ChartCard title="Item sales by category" summary={rows[0]?.value ? `${rows[0].label} leads` : "No sales yet"} headers={["Category", "Item sales"]} rows={rows.map((r) => [r.label, format(r.value)])} className="xl:col-span-2">
      <RankedBars data={rows} color={GOLD} name="Item sales" formatValue={(v) => formatCompactPrice(v, currency)} />
    </ChartCard>
  );
}
