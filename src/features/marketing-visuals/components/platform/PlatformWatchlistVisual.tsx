import { Bell, BellRing, ChevronDown, Link2, Plus, Star } from "lucide-react";
import { formatCurrencyValue } from "@/features/currency/lib/currency-formatters";
import { cn } from "@/utils/cn";
import { WATCHLIST_EXAMPLE } from "../../lib/platform-example-data";

export function PlatformWatchlistVisual({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="A watchlist with price alerts on two stocks and a copied share link, with example data"
      className={cn(
        "pointer-events-none flex flex-col gap-3 select-none",
        className,
      )}
    >
      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Star className="size-4 fill-brand-gold text-brand-gold" />
            My watchlist
            <ChevronDown className="size-3.5 text-muted-foreground" />
          </span>
          <span className="flex size-7 items-center justify-center rounded-md border border-border text-muted-foreground">
            <Plus className="size-3.5" />
          </span>
        </div>
        <ul>
          {WATCHLIST_EXAMPLE.map((row, index) => (
            <li
              key={row.symbol}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5",
                index > 0 && "border-t border-border/60",
                index === 0 && "bg-muted/50",
              )}
            >
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-foreground">
                  {row.symbol}
                </span>
                <span className="block truncate text-xs text-muted-foreground">
                  {row.name}
                </span>
              </span>
              <span className="text-right tabular-nums">
                <span className="block text-sm text-foreground">
                  {formatCurrencyValue(row.close, "INR")}
                </span>
                <span
                  className={cn(
                    "block text-xs font-medium",
                    row.changePct >= 0 ? "text-brand-green" : "text-brand-red",
                  )}
                >
                  {row.changePct >= 0 ? "+" : ""}
                  {row.changePct.toFixed(2)}%
                </span>
              </span>
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-md",
                  row.alert
                    ? "bg-brand-gold/15 text-landing-accent-text"
                    : "text-muted-foreground/50",
                )}
              >
                {row.alert ? (
                  <BellRing className="size-3.5" />
                ) : (
                  <Bell className="size-3.5" />
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
        <span className="flex size-8 items-center justify-center rounded-lg bg-brand-gold/15 text-landing-accent-text">
          <BellRing className="size-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-foreground">
            Price alert set
          </span>
          <span className="block text-xs text-muted-foreground">
            NILGIRIINF crosses ₹1,300.00
          </span>
        </span>
      </div>
      <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-xs">
        <Link2 className="size-3.5 shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate text-muted-foreground">
          stockharvesting.com/charts?symbol=NILGIRIINF&amp;exchange=BSE
        </span>
        <span className="font-semibold text-landing-accent-text">
          Link copied
        </span>
      </div>
    </div>
  );
}
