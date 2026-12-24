import { formatCurrencyValue } from "@/features/currency/lib/currency-formatters";
import { formatMediumDate } from "@/features/dashboard/lib/format-as-of-date";
import { formatSignedPct, formatStockVolume } from "../lib/stock-detail-copy";
import type {
  PublicStockFiftyTwoWeek,
  PublicStockLatestSession,
} from "../types";
import { StockSectionCard } from "./StockSectionCard";

type StockKeyStatsProps = {
  latest: PublicStockLatestSession | null;
  fiftyTwoWeek: PublicStockFiftyTwoWeek | null;
  currency: string;
};

function RangeBar({
  label,
  low,
  high,
  current,
  currency,
}: {
  label: string;
  low: number;
  high: number;
  current: number;
  currency: string;
}) {
  const span = high - low || 1;
  const positionPct = Math.min(
    100,
    Math.max(0, ((current - low) / span) * 100),
  );

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-landing-text-muted">
        {label}
      </span>
      <div className="relative h-1.5 rounded-full bg-muted">
        <span
          className="absolute inset-y-0 left-0 rounded-full bg-brand-gold/45"
          style={{ width: `${positionPct}%` }}
          aria-hidden="true"
        />
        <span
          className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-brand-gold shadow-sm"
          style={{ left: `${positionPct}%` }}
          aria-hidden="true"
        />
      </div>
      <div className="flex justify-between font-mono text-xs text-landing-text-secondary tabular-nums">
        <span>{formatCurrencyValue(low, currency)}</span>
        <span>{formatCurrencyValue(high, currency)}</span>
      </div>
    </div>
  );
}

export function StockKeyStats({
  latest,
  fiftyTwoWeek,
  currency,
}: StockKeyStatsProps) {
  if (!latest) return null;

  const stats = [
    {
      label: "Previous close",
      value:
        latest.previousClose !== null
          ? formatCurrencyValue(latest.previousClose, currency)
          : "—",
    },
    { label: "Open", value: formatCurrencyValue(latest.open, currency) },
    { label: "Volume", value: formatStockVolume(latest.volume) },
    {
      label: "From 52W high",
      value: fiftyTwoWeek ? formatSignedPct(fiftyTwoWeek.fromHighPct) : "—",
    },
  ];

  return (
    <StockSectionCard className="flex flex-col gap-5">
      <h2 className="stock-card-title">Key stats</h2>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-1">
            <dt className="text-xs text-landing-text-muted">{stat.label}</dt>
            <dd className="font-mono text-sm font-semibold text-foreground tabular-nums">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-5 border-t border-landing-border pt-5">
        <RangeBar
          label="Day's range"
          low={latest.low}
          high={latest.high}
          current={latest.close}
          currency={currency}
        />
        {fiftyTwoWeek && (
          <>
            <RangeBar
              label="52-week range"
              low={fiftyTwoWeek.low}
              high={fiftyTwoWeek.high}
              current={latest.close}
              currency={currency}
            />
            <p className="-mt-2 text-xs text-landing-text-muted">
              Low on {formatMediumDate(fiftyTwoWeek.lowDate)} · High on{" "}
              {formatMediumDate(fiftyTwoWeek.highDate)}
            </p>
          </>
        )}
      </div>
    </StockSectionCard>
  );
}
