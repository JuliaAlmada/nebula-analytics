import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Sparkline } from "@/components/charts";
import type { Kpi } from "@/lib/data";

const accentVar: Record<Kpi["accent"], string> = {
  accent: "var(--color-accent)",
  cyan: "var(--color-cyan)",
  success: "var(--color-success)",
  warning: "var(--color-warning)",
};

export function StatCard({ kpi, index = 0 }: { kpi: Kpi; index?: number }) {
  // A downward churn is good; otherwise up = good.
  const positive = kpi.label.toLowerCase().includes("churn")
    ? kpi.trend === "down"
    : kpi.trend === "up";

  return (
    <div
      className="glass animate-fade-up rounded-[var(--radius-card)] p-5"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted">{kpi.label}</p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums">
            {kpi.value}
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-xs font-medium ${
            positive
              ? "bg-success/10 text-success"
              : "bg-danger/10 text-danger"
          }`}
        >
          {kpi.trend === "up" ? (
            <ArrowUpRight className="size-3.5" />
          ) : (
            <ArrowDownRight className="size-3.5" />
          )}
          {Math.abs(kpi.delta)}%
        </span>
      </div>
      <div className="-mx-1 mt-3">
        <Sparkline data={kpi.spark} color={accentVar[kpi.accent]} />
      </div>
    </div>
  );
}
