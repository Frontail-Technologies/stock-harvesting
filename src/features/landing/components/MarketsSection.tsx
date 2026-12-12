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
          eyebrow="04 / Coverage"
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

        <Stagger className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-landing-border bg-landing-border lg:grid-cols-4">
          {FACTS.map((fact) => (
            <StaggerItem key={fact.label} className="bg-card p-6">
              <p className="text-3xl font-extrabold tracking-tight text-foreground">
                {fact.value}
              </p>
              <p className="mt-1 font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
                {fact.label}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1} className="mt-14">
          <h3 className="text-center text-base font-semibold text-foreground">
            Free charts for popular stocks
          </h3>
          <ul className="mt-5 flex flex-wrap justify-center gap-2">
            {POPULAR_STOCKS.map((stock) => (
              <li key={stock.symbol}>
                <Link
                  href={buildStockPageHref(stock.symbol, DEFAULT_EXCHANGE)}
                  title={stock.name}
                  className="inline-flex rounded-lg border border-landing-border bg-card px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-brand-gold/60 hover:text-landing-accent-text"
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
