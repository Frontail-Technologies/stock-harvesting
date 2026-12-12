import { Bell, Link2, Star } from "lucide-react";
import { ExampleTag, MonoLabel, VisualPanel, VisualStage } from "./VisualStage";

const WATCHLIST = [
  { symbol: "NORTHWIND", price: "₹1,284.50", change: "+4.8%", alert: "₹1,300" },
  { symbol: "SAHYADRI", price: "₹642.10", change: "+3.1%" },
  { symbol: "KONKANPH", price: "₹2,118.00", change: "+2.6%", alert: "₹2,050" },
];

export function TrackVisual({ className }: { className?: string }) {
  return (
    <VisualStage
      label="A watchlist with price alerts set on two stocks and a share link, using example data"
      className={className}
    >
      <div className="flex h-full flex-col justify-center gap-[1em] p-[1.6em]">
        <VisualPanel>
          <div className="flex items-center justify-between border-b border-border px-[1.1em] py-[0.8em]">
            <span className="flex items-center gap-[0.5em] font-semibold">
              <Star className="size-[1em] fill-brand-gold text-brand-gold" />
              My watchlist
            </span>
            <ExampleTag />
          </div>
          <ul>
            {WATCHLIST.map((row, index) => (
              <li
                key={row.symbol}
                className={`flex items-center gap-[0.9em] px-[1.1em] py-[0.75em] ${index > 0 ? "border-t border-border" : ""}`}
              >
                <span className="min-w-0 flex-1 truncate font-semibold">{row.symbol}</span>
                <span className="tabular-nums text-foreground/80">{row.price}</span>
                <span className="w-[3.6em] text-right text-[0.9em] text-brand-green tabular-nums">{row.change}</span>
                <span className="flex w-[6.2em] justify-end">
                  {row.alert ? (
                    <span className="inline-flex items-center gap-[0.35em] border border-brand-gold/60 px-[0.45em] py-[0.1em] font-mono text-[0.72em] text-landing-accent-text">
                      <Bell className="size-[0.95em]" />
                      {row.alert}
                    </span>
                  ) : (
                    <MonoLabel>No alert</MonoLabel>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </VisualPanel>
        <VisualPanel className="flex items-center gap-[0.7em] px-[1.1em] py-[0.7em]">
          <Link2 className="size-[1em] shrink-0 text-landing-accent-text" />
          <span className="min-w-0 flex-1 truncate font-mono text-[0.8em] text-muted-foreground">
            stockharvesting.com/charts?symbol=NORTHWIND&amp;exchange=BSE
          </span>
          <MonoLabel className="text-landing-accent-text">Copied</MonoLabel>
        </VisualPanel>
      </div>
    </VisualStage>
  );
}
