import { BellRing, CalendarCheck } from "lucide-react";
import { formatCurrencyValue } from "@/features/currency/lib/currency-formatters";
import { cn } from "@/utils/cn";
import { buildExampleCandles } from "../../lib/example-candles";
import { HARVEST_EXAMPLE_ROWS } from "../../lib/platform-example-data";

const SPARK_WIDTH = 96;
const SPARK_HEIGHT = 28;

function sparkPath(seed: number) {
  const closes = buildExampleCandles(28, seed, 0.45).map(
    (candle) => candle.close,
  );
  const min = Math.min(...closes);
  const max = Math.max(...closes);
  const range = max - min || 1;
  return closes
    .map((close, index) => {
      const x = (index / (closes.length - 1)) * SPARK_WIDTH;
      const y = SPARK_HEIGHT - ((close - min) / range) * (SPARK_HEIGHT - 4) - 2;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

const PAST_WEEKS = ["04 Dec 2026", "27 Nov 2026"];

export function WeeklyListStackVisual({ className }: { className?: string }) {
  const rows = HARVEST_EXAMPLE_ROWS.slice(0, 4);

  return (
    <div
      role="img"
      aria-label="This week's list of qualified stocks stacked on top of earlier weeks, with example data"
      className={cn("pointer-events-none relative select-none", className)}
    >
      {PAST_WEEKS.map((week, index) => (
        <div
          key={week}
          className="absolute inset-x-0 top-0 rounded-2xl border border-border bg-card shadow-lg"
          style={{
            transform: `translate(${(index + 1) * 18}px, ${(index + 1) * -16}px) rotate(${(index + 1) * 2.5}deg)`,
            opacity: 0.7 - index * 0.25,
            height: "100%",
          }}
        ></div>
      ))}

      <div className="relative rounded-2xl border border-brand-gold/40 bg-card shadow-2xl shadow-black/20">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-brand-gold/15 text-landing-accent-text">
              <CalendarCheck className="size-4.5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">
                This week&rsquo;s list
              </p>
              <p className="text-xs text-muted-foreground">
                Week ending 11 Dec 2026 · BSE 500
              </p>
            </div>
          </div>
          <span className="rounded-full bg-brand-gold px-2.5 py-1 text-[0.6875rem] font-bold text-brand-charcoal">
            New
          </span>
        </div>

        <ul className="px-2 py-2">
          {rows.map((row, index) => (
            <li
              key={row.symbol}
              className="flex items-center gap-4 rounded-lg px-3 py-2.5"
            >
              <span className="w-4 text-right text-xs text-muted-foreground tabular-nums">
                {index + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-foreground">
                  {row.symbol}
                </span>
                <span className="block truncate text-xs text-muted-foreground">
                  {row.name}
                </span>
              </span>
              <svg
                viewBox={`0 0 ${SPARK_WIDTH} ${SPARK_HEIGHT}`}
                className="hidden h-7 w-24 shrink-0 overflow-visible sm:block"
                aria-hidden="true"
              >
                <path
                  d={sparkPath(index * 13 + 5)}
                  fill="none"
                  stroke="var(--brand-green)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <span className="w-20 text-right tabular-nums">
                <span className="block text-sm text-foreground">
                  {formatCurrencyValue(row.close, "INR")}
                </span>
                <span className="block text-xs font-medium text-brand-green">
                  +{row.changePct.toFixed(2)}%
                </span>
              </span>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-3 border-t border-border px-5 py-3 text-xs text-muted-foreground">
          <span>+2 more qualified</span>
          <span className="text-[0.625rem] font-medium tracking-wide uppercase">
            Example data
          </span>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-4 flex items-center gap-2.5 rounded-xl border border-border bg-popover px-3.5 py-2.5 shadow-xl sm:-left-8">
        <span className="flex size-7 items-center justify-center rounded-full bg-brand-gold text-brand-charcoal">
          <BellRing className="size-3.5" />
        </span>
        <span>
          <span className="block text-xs font-semibold text-foreground">
            New list is out
          </span>
          <span className="block text-[0.6875rem] text-muted-foreground">
            Friday, after the close
          </span>
        </span>
      </div>
    </div>
  );
}
