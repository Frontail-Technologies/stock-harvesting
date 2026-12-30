"use client";

import {
  ChevronDown,
  ChevronUp,
  Pencil,
  SlidersHorizontal,
} from "lucide-react";
import { useCurrency } from "@/features/currency";
import { useSearchModalStore } from "@/features/global-search/stores/search-modal-store";
import type { Candle, Stock } from "@/types/market";
import { cn } from "@/utils/cn";
import { formatCompactVolume } from "@/utils/formatters";
import type { Timeframe } from "../../types";

const CHANGE_PERIOD_LABEL: Record<Timeframe, string> = {
  "1D": "in 1 day",
  "1W": "in 1 week",
  "1M": "in 1 month",
};

function formatCandleDate(time: string) {
  const parsed = new Date(`${time.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return time;
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(parsed);
}

type MobileChartHeaderProps = {
  stock: Stock;
  candles: Candle[];
  timeframe: Timeframe;
  activeCandleTime: string | null;
  inHarvest: boolean | null;
  showHarvest: boolean;
  onDraw: () => void;
  onOpenTools: () => void;
  onOpenPerformance: () => void;
};

export function MobileChartHeader({
  stock,
  candles,
  timeframe,
  activeCandleTime,
  inHarvest,
  showHarvest,
  onDraw,
  onOpenTools,
  onOpenPerformance,
}: MobileChartHeaderProps) {
  const { formatStockCurrency } = useCurrency();
  const openSearch = useSearchModalStore((state) => state.open);
  const latest = candles[candles.length - 1];
  const previous = candles[candles.length - 2];
  const shown =
    candles.find((candle) => candle.time === activeCandleTime) ?? latest;
  const changePct =
    latest && previous && previous.close
      ? ((latest.close - previous.close) / previous.close) * 100
      : null;
  const price = (value: number) => formatStockCurrency(value, stock.exchange);

  const details = shown && [
    { label: "", value: formatCandleDate(shown.time) },
    { label: "O", value: price(shown.open) },
    { label: "H", value: price(shown.high) },
    { label: "L", value: price(shown.low) },
    { label: "C", value: price(shown.close) },
    { label: "V", value: formatCompactVolume(shown.volume) },
  ];
  const harvestLabel =
    inHarvest === null
      ? "Checking"
      : inHarvest
        ? "In harvest"
        : "Not in harvest";

  return (
    <div className="bg-(--scanner-chart-bg) px-4 pt-[calc(0.375rem+env(safe-area-inset-top))] pb-1 text-foreground">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={(event) => openSearch(event.currentTarget)}
          aria-label={`${stock.symbol}, search another stock`}
          className="flex min-h-10 min-w-0 flex-1 items-baseline gap-1.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex shrink-0 items-center gap-1 text-lg leading-tight font-semibold tracking-tight">
            {stock.symbol}
            <ChevronDown className="size-4 shrink-0" />
          </span>
          {!showHarvest && (
            <span className="min-w-0 truncate text-[0.8125rem] text-muted-foreground">
              {stock.name && stock.name !== stock.symbol
                ? stock.name
                : stock.exchange}
            </span>
          )}
        </button>
        {showHarvest && (
          <button
            type="button"
            onClick={onOpenPerformance}
            aria-haspopup="dialog"
            className="flex h-7 shrink-0 items-center gap-1 rounded-full bg-muted pr-1.5 pl-2 text-[0.6875rem] font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {inHarvest && (
              <span
                aria-hidden
                className="size-2 shrink-0 rounded-full bg-primary"
              />
            )}
            {harvestLabel}
            <ChevronUp className="size-3.5" />
          </button>
        )}
        <button
          type="button"
          onClick={onDraw}
          className="flex h-9 items-center gap-1.5 rounded-[10px] bg-muted px-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Pencil className="size-4" />
          Draw
        </button>
        <button
          type="button"
          onClick={onOpenTools}
          aria-label="Chart tools"
          className="-mr-2 flex size-10 items-center justify-center rounded-[10px] outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <SlidersHorizontal className="size-5" />
        </button>
      </div>

      {latest && (
        <div className="flex items-center gap-2">
          <div className="flex min-w-0 flex-1 items-baseline gap-x-2 tabular-nums">
            <span className="shrink-0 text-2xl leading-tight font-semibold tracking-tight">
              {price(latest.close)}
            </span>
            {changePct !== null && (
              <span
                className={cn(
                  "shrink-0 text-[0.8125rem] font-medium whitespace-nowrap",
                  changePct >= 0 ? "text-success" : "text-danger",
                )}
              >
                {changePct >= 0 ? "+" : "\u2212"}
                {Math.abs(changePct).toFixed(2)}%{" "}
                {CHANGE_PERIOD_LABEL[timeframe]}
              </span>
            )}
          </div>
        </div>
      )}

      {details && (
        <dl className="-mx-4 mt-0.5 flex gap-x-3 overflow-x-auto px-4 text-xs whitespace-nowrap tabular-nums [scrollbar-width:none]">
          {details.map((detail) => (
            <div key={detail.label || "date"} className="flex shrink-0 gap-1">
              <dt
                className={cn(
                  "text-muted-foreground",
                  !detail.label && "sr-only",
                )}
              >
                {detail.label || "Date"}
              </dt>
              <dd className={cn(!detail.label && "text-muted-foreground")}>
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
