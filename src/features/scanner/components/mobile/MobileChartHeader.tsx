"use client";

import { ChevronDown, Pencil, SlidersHorizontal } from "lucide-react";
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
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" }).format(parsed);
}

type MobileChartHeaderProps = {
  stock: Stock;
  candles: Candle[];
  timeframe: Timeframe;
  activeCandleTime: string | null;
  onDraw: () => void;
  onOpenTools: () => void;
};

export function MobileChartHeader({
  stock,
  candles,
  timeframe,
  activeCandleTime,
  onDraw,
  onOpenTools,
}: MobileChartHeaderProps) {
  const { formatStockCurrency } = useCurrency();
  const openSearch = useSearchModalStore((state) => state.open);
  const latest = candles[candles.length - 1];
  const previous = candles[candles.length - 2];
  const shown = candles.find((candle) => candle.time === activeCandleTime) ?? latest;
  const changePct =
    latest && previous && previous.close ? ((latest.close - previous.close) / previous.close) * 100 : null;
  const price = (value: number) => formatStockCurrency(value, stock.exchange);

  const details = shown && [
    { label: "", value: formatCandleDate(shown.time) },
    { label: "Open", value: price(shown.open) },
    { label: "High", value: price(shown.high) },
    { label: "Volume", value: formatCompactVolume(shown.volume) },
    { label: "Close", value: price(shown.close) },
    { label: "Low", value: price(shown.low) },
  ];

  return (
    <div className="bg-(--scanner-chart-bg) px-4 pt-[calc(0.5rem+env(safe-area-inset-top))] pb-1.5 text-foreground">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={(event) => openSearch(event.currentTarget)}
          aria-label={`${stock.symbol}, search another stock`}
          className="flex min-h-11 min-w-0 flex-1 flex-col justify-center text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex max-w-full items-center gap-1.5 text-xl leading-tight font-semibold tracking-tight">
            <span className="truncate">{stock.symbol}</span>
            <ChevronDown className="size-4 shrink-0" />
          </span>
          <span className="max-w-full truncate text-[0.8125rem] text-muted-foreground">
            {stock.name && stock.name !== stock.symbol ? stock.name : stock.exchange}
          </span>
        </button>
        <button
          type="button"
          onClick={onDraw}
          className="flex h-11 items-center gap-2 rounded-[10px] bg-muted px-3.5 text-[0.9375rem] font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Pencil className="size-4" />
          Draw
        </button>
        <button
          type="button"
          onClick={onOpenTools}
          aria-label="Chart tools"
          className="-mr-2 flex size-11 items-center justify-center rounded-[10px] outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <SlidersHorizontal className="size-5" />
        </button>
      </div>

      {latest && (
        <div className="mt-1 flex flex-wrap items-baseline gap-x-2.5 tabular-nums">
          <span className="text-[1.875rem] leading-tight font-semibold tracking-tight">{price(latest.close)}</span>
          {changePct !== null && (
            <span className={cn("text-[0.9375rem] font-medium", changePct >= 0 ? "text-success" : "text-danger")}>
              {changePct >= 0 ? "+" : "\u2212"}
              {Math.abs(changePct).toFixed(2)}% {CHANGE_PERIOD_LABEL[timeframe]}
            </span>
          )}
        </div>
      )}

      {details && (
        <dl className="mt-1 grid grid-cols-[auto_auto_auto] justify-between gap-x-2 gap-y-px text-[0.8125rem] tabular-nums">
          {details.map((detail) => (
            <div key={detail.label || "date"} className="flex gap-1 whitespace-nowrap">
              <dt className={cn("text-muted-foreground", !detail.label && "sr-only")}>{detail.label || "Date"}</dt>
              <dd className={cn(!detail.label && "text-muted-foreground")}>{detail.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
