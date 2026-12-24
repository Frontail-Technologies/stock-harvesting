import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { formatCurrencyValue } from "@/features/currency/lib/currency-formatters";
import { formatMediumDate } from "@/features/dashboard/lib/format-as-of-date";
import { ShareMenu } from "@/features/scanner/components/ShareMenu";
import type { Stock } from "@/types/market";
import { formatSignedChange } from "@/utils/formatters";
import { getAvatarInitials } from "@/utils/api-client";
import { cn } from "@/utils/cn";
import { StockDetailWatchlistAction } from "./StockDetailWatchlistAction";

type StockDetailHeaderProps = {
  stock: Stock;
  companyName: string;
  price: number | null;
  changeAbs: number | null;
  changePct: number | null;
  priceDate: string | null;
  sector: string | null;
  industry: string | null;
  currency: string;
};

export function StockDetailHeader({
  stock,
  companyName,
  price,
  changeAbs,
  changePct,
  priceDate,
  sector,
  industry,
  currency,
}: StockDetailHeaderProps) {
  const initials = getAvatarInitials(companyName || stock.symbol, stock.symbol);
  const hasChange = changeAbs !== null && changePct !== null;
  const signed = hasChange ? formatSignedChange(changeAbs, changePct) : null;
  const tags = [sector, industry].filter((tag): tag is string => Boolean(tag));

  return (
    <header className="flex flex-col gap-6">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1 text-xs text-landing-text-muted"
      >
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3" />
        <Link href="/#stocks" className="hover:text-foreground">
          Stocks
        </Link>
        <ChevronRight className="size-3" />
        <span className="font-medium text-foreground">{stock.symbol}</span>
      </nav>

      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-4">
          <span
            aria-hidden="true"
            className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gold font-mono text-base font-semibold text-brand-charcoal sm:size-16 sm:text-lg"
          >
            {initials}
          </span>
          <div className="min-w-0">
            <h1 className="stock-title text-balance">
              {companyName || stock.symbol}
            </h1>
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="rounded-md bg-foreground px-2 py-0.5 font-mono text-[0.6875rem] font-semibold text-background">
                {stock.symbol}
              </span>
              <span className="rounded-md border border-landing-border px-2 py-0.5 font-mono text-[0.6875rem] font-medium text-landing-text-secondary">
                {stock.exchange}
              </span>
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-landing-border px-2 py-0.5 text-[0.6875rem] font-medium text-landing-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <StockDetailWatchlistAction
            exchange={stock.exchange}
            symbol={stock.symbol}
            className="size-10 rounded-lg border border-landing-border bg-card"
          />
          <ShareMenu
            stock={stock}
            className="size-10 rounded-lg border border-landing-border bg-card"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="font-mono text-4xl font-semibold tracking-tight text-foreground tabular-nums sm:text-5xl">
          {price !== null ? formatCurrencyValue(price, currency) : "—"}
        </span>
        {signed && (
          <span
            className={cn(
              "rounded-lg px-2.5 py-1 font-mono text-sm font-semibold tabular-nums",
              signed.isPositive
                ? "bg-brand-green/12 text-brand-green"
                : "bg-brand-red/12 text-brand-red",
            )}
          >
            {signed.text}
          </span>
        )}
        {!hasChange && (
          <span className="text-sm text-landing-text-muted">
            No market data available
          </span>
        )}
        {price !== null && (
          <span className="w-full text-xs text-landing-text-muted">
            {priceDate
              ? `Close on ${formatMediumDate(priceDate)}`
              : "Latest available close"}{" "}
            · Updated after each trading day
          </span>
        )}
      </div>
    </header>
  );
}
