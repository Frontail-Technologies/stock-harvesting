"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useSearchModalStore } from "@/features/global-search/stores/search-modal-store";
import { buildFullChartHref } from "@/features/stock-detail/lib/stock-detail-links";
import { DEFAULT_EXCHANGE, HERO_STOCK_CHIPS } from "../lib/market-coverage";

export function HeroStockSearch() {
  const open = useSearchModalStore((state) => state.open);

  return (
    <div className="w-full max-w-xl">
      <button
        type="button"
        onClick={(event) => open(event.currentTarget)}
        className="flex h-14 w-full cursor-text items-center gap-3 rounded-xl border border-landing-border-strong bg-card px-4 text-left text-base text-muted-foreground shadow-sm transition-colors hover:border-brand-gold/60"
      >
        <Search className="size-5 text-landing-accent-text" />
        <span className="flex-1">Look up any stock&hellip;</span>
        <kbd className="hidden rounded border border-landing-border px-1.5 py-0.5 font-mono text-[0.6875rem] sm:inline">
          Ctrl K
        </kbd>
      </button>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-muted-foreground">Try</span>
        {HERO_STOCK_CHIPS.map((stock) => (
          <Link
            key={stock.symbol}
            href={buildFullChartHref(stock.symbol, DEFAULT_EXCHANGE)}
            className="rounded-full border border-landing-border px-2.5 py-1 font-medium text-foreground transition-colors hover:border-brand-gold/60 hover:text-landing-accent-text"
          >
            {stock.symbol}
          </Link>
        ))}
      </div>
    </div>
  );
}
