import { cn } from "@/utils/cn";
import { formatSignedPct } from "../lib/stock-detail-copy";
import type { PublicStockSummary } from "../types";

type StockPerformanceProps = {
  symbol: string;
  performance: PublicStockSummary["performance"];
};

export function StockPerformance({
  symbol,
  performance,
}: StockPerformanceProps) {
  if (performance.every((entry) => entry.changePct === null)) return null;

  const largest = Math.max(
    1,
    ...performance.map((entry) => Math.abs(entry.changePct ?? 0)),
  );

  return (
    <div className="landing-feature-stage landing-card-stage flex-col gap-4 p-5 sm:p-6">
      <div className="w-full">
        <h3 className="stock-card-title">{symbol} price performance</h3>
        <p className="mt-1 text-sm text-landing-text-secondary">
          Change in closing price over each period.
        </p>
      </div>
      <dl className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-3">
        {performance.map((entry) => {
          const value = entry.changePct;
          const positive = value !== null && value >= 0;
          return (
            <div
              key={entry.period}
              className="flex flex-col gap-2.5 rounded-2xl border border-landing-border bg-card px-4 py-3.5"
            >
              <dt className="font-mono text-xs font-medium text-landing-text-muted">
                {entry.period}
              </dt>
              <dd
                className={cn(
                  "font-mono text-lg font-semibold tabular-nums",
                  value === null
                    ? "text-landing-text-muted"
                    : positive
                      ? "text-brand-green"
                      : "text-brand-red",
                )}
              >
                {formatSignedPct(value)}
              </dd>
              <div className="h-1 rounded-full bg-muted" aria-hidden="true">
                {value !== null && (
                  <div
                    className={cn(
                      "h-full rounded-full",
                      positive ? "bg-brand-green" : "bg-brand-red",
                    )}
                    style={{
                      width: `${Math.max(4, (Math.abs(value) / largest) * 100)}%`,
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
