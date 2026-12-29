"use client";

import { formatCurrencyValue, getCurrencyForExchange } from "@/features/currency";
import type { MarketExchangeInfo } from "@/features/market";
import type { Stock } from "@/types/market";
import { cn } from "@/utils/cn";
import { formatSigned, toneClassForValue } from "@/utils/format-signed";

type SearchStockRowProps = {
  id: string;
  stock: Stock;
  sector: string | null;
  inHarvest: boolean;
  active: boolean;
  exchanges: MarketExchangeInfo[];
  onHighlight: () => void;
  onSelect: () => void;
};

export function SearchStockRow({
  id,
  stock,
  sector,
  inHarvest,
  active,
  exchanges,
  onHighlight,
  onSelect,
}: SearchStockRowProps) {
  return (
    <button
      id={id}
      type="button"
      role="option"
      aria-selected={active}
      tabIndex={-1}
      onMouseMove={onHighlight}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onSelect}
      className={cn(
        "flex min-h-14.5 w-full cursor-pointer items-center justify-between gap-4 px-5 py-1.5 text-left",
        active && "bg-muted",
      )}
    >
      <span className="min-w-0">
        <span className="flex items-center gap-2 font-semibold">
          <span className="truncate">{stock.symbol}</span>
          {inHarvest && (
            <span role="img" aria-label="In harvest" className="size-2.5 shrink-0 rounded-full bg-primary" />
          )}
        </span>
        <span className="block truncate text-[0.8125rem] text-muted-foreground">
          {[stock.name, sector ?? stock.exchange].filter(Boolean).join(", ")}
        </span>
      </span>
      {stock.hasMarketData && (
        <span className="shrink-0 text-right tabular-nums">
          <span className="block font-medium">
            {formatCurrencyValue(stock.close, getCurrencyForExchange(stock.exchange, exchanges))}
          </span>
          {stock.changePct !== null && (
            <span className={cn("block text-[0.8125rem] font-medium", toneClassForValue(stock.changePct))}>
              {formatSigned(stock.changePct, "%")}
            </span>
          )}
        </span>
      )}
    </button>
  );
}
