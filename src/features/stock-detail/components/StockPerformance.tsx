import { cn } from "@/utils/cn";
import { changeColorClass } from "@/utils/formatters";
import { formatSignedPct } from "../lib/stock-detail-copy";
import type { PublicStockSummary } from "../types";
import { StockSectionCard } from "./StockSectionCard";

type StockPerformanceProps = {
  symbol: string;
  performance: PublicStockSummary["performance"];
};

export function StockPerformance({ symbol, performance }: StockPerformanceProps) {
  if (performance.every((entry) => entry.changePct === null)) return null;

  return (
    <section>
      <h2 className="text-lg font-semibold text-foreground">{symbol} price performance</h2>
      <StockSectionCard className="mt-4 p-0">
        <dl className="grid grid-cols-3 divide-x divide-y divide-border sm:grid-cols-5 sm:divide-y-0">
          {performance.map((entry) => (
            <div key={entry.period} className="flex flex-col gap-1 px-4 py-3">
              <dt className="text-xs font-medium text-muted-foreground">{entry.period}</dt>
              <dd
                className={cn(
                  "text-base font-semibold tabular-nums",
                  entry.changePct === null ? "text-muted-foreground" : changeColorClass(entry.changePct >= 0),
                )}
              >
                {formatSignedPct(entry.changePct)}
              </dd>
            </div>
          ))}
        </dl>
      </StockSectionCard>
    </section>
  );
}
