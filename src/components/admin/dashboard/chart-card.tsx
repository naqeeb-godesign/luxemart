"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Panel } from "../admin-page";

interface ChartCardProps {
  title: string;
  summary: string;
  headers: [string, string];
  rows: [string, string][];
  children: ReactNode;
  className?: string;
}

/** Every chart can be read as a table as well. */
export function ChartCard({ title, summary, headers, rows, children, className }: ChartCardProps) {
  const [asTable, setAsTable] = useState(false);
  return (
    <Panel title={title} className={className} action={<button type="button" onClick={() => setAsTable(!asTable)} className="py-1 text-sm text-muted-foreground underline-offset-4 hover:underline">{asTable ? "Show chart" : "Show table"}</button>}>
      <p className="-mt-3 mb-5 text-2xl font-medium">{summary}</p>
      {asTable ? (
        <div className="h-64 overflow-y-auto" tabIndex={0} aria-label={`${title} table`}>
          <table className="w-full text-sm">
            <thead><tr className="border-b text-left">{headers.map((h, i) => <th key={h} className={cn("py-2 font-medium", i && "text-right")}>{h}</th>)}</tr></thead>
            <tbody className="divide-y">{rows.map(([a, b]) => <tr key={a}><td className="py-2">{a}</td><td className="py-2 text-right tabular-nums">{b}</td></tr>)}</tbody>
          </table>
        </div>
      ) : <div className="h-64">{children}</div>}
    </Panel>
  );
}
