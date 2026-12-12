import Link from "next/link";
import { buildStockPageHref } from "@/features/stock-detail/lib/stock-detail-links";
import { cn } from "@/utils/cn";
import {
  DEFAULT_EXCHANGE,
  LANDING_COVERAGE,
  POPULAR_STOCKS,
} from "../lib/market-coverage";
import { LandingSectionHeading } from "./LandingSectionHeading";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

const FACTS = [
  { value: LANDING_COVERAGE.stockCount, label: "Listed stocks" },
  { value: "All", label: "Indices & sectors" },
  { value: "Daily", label: "End-of-day prices" },
  { value: "Friday", label: "Weekly scan, IST" },
];

export function MarketsSection() {
  return (
    <section
      id="stocks"
      className="landing-section relative"
      aria-labelledby="stocks-heading"
    >
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <LandingSectionHeading
          id="stocks-heading"
          eyebrow="Coverage"
          title={["Built for ", "Indian markets", "."]}
        />

        <Reveal
          delay={0.1}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {LANDING_COVERAGE.exchanges.map((exchange) => (
            <span
              key={exchange.code}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs tracking-[0.14em] uppercase",
                exchange.status === "live"
                  ? "border-brand-gold/50 text-landing-accent-text"
                  : "border-landing-border text-muted-foreground",
              )}
            >
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  exchange.status === "live"
                    ? "bg-brand-gold"
                    : "bg-muted-foreground/50",
                )}
              />
              {exchange.label}
              <span className="text-muted-foreground">
                {exchange.status === "live" ? "Live" : "Coming soon"}
              </span>
            </span>
          ))}
        </Reveal>

        <Stagger className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-y-10 lg:grid-cols-4">
          {FACTS.map((fact) => (
            <StaggerItem key={fact.label} className="text-center">
              <p className="font-mono text-4xl font-semibold tracking-tight text-foreground tabular-nums">
                {fact.value}
              </p>
              <p className="mt-2 text-sm text-landing-text-muted">
                {fact.label}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1} className="mt-16">
          <h3 className="text-center font-mono text-xs tracking-[0.16em] text-landing-text-muted uppercase">
            Free charts for popular stocks
          </h3>
          <ul className="mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-x-5 gap-y-2">
            {POPULAR_STOCKS.map((stock) => (
              <li key={stock.symbol}>
                <Link
                  href={buildStockPageHref(stock.symbol, DEFAULT_EXCHANGE)}
                  title={stock.name}
                  className="text-sm text-landing-text-body underline-offset-4 transition-colors hover:text-landing-accent-text hover:underline"
                >
                  {stock.name}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
