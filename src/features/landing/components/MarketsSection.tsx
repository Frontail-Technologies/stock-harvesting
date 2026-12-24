import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  LayoutGrid,
  LineChart,
  ListChecks,
} from "lucide-react";
import { buildStockPageHref } from "@/features/stock-detail/lib/stock-detail-links";
import {
  DEFAULT_EXCHANGE,
  LANDING_COVERAGE,
  POPULAR_STOCKS,
} from "../lib/market-coverage";
import { IndiaDotMap } from "./IndiaDotMap";
import { LandingSectionHeading } from "./LandingSectionHeading";
import { Reveal } from "./Reveal";

const FACTS = [
  {
    icon: ListChecks,
    title: `${LANDING_COVERAGE.stockCount} listed stocks`,
    text: "Large caps to small caps, from across India",
  },
  {
    icon: LayoutGrid,
    title: "Every index and sector",
    text: "Indices, sectors and industries side by side",
  },
  {
    icon: LineChart,
    title: "Daily end-of-day prices",
    text: "Updated after every trading session",
  },
  {
    icon: CalendarClock,
    title: "A weekly scan",
    text: "Every Friday after the close, in IST",
  },
];

export function MarketsSection() {
  return (
    <section
      id="stocks"
      className="landing-section relative"
      aria-labelledby="stocks-heading"
    >
      <div className="landing-container relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <LandingSectionHeading
              id="stocks-heading"
              eyebrow="Coverage"
              title={["Built for ", "Indian markets", "."]}
              align="left"
            />

            <Reveal delay={0.1}>
              <ul className="mt-8 border-t border-landing-border">
                {FACTS.map((fact) => (
                  <li
                    key={fact.title}
                    className="flex items-center gap-4 border-b border-landing-border py-4 sm:py-5"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-gold/15 text-landing-accent-text">
                      <fact.icon className="size-4" />
                    </span>
                    <span>
                      <span className="block font-semibold text-foreground">
                        {fact.title}
                      </span>
                      <span className="block text-sm text-landing-text-muted">
                        {fact.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.15}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/charts"
                className="landing-btn-primary landing-btn-lg inline-flex items-center gap-2"
              >
                Open free charts
                <ArrowRight className="size-4" />
              </Link>
              <span className="flex flex-wrap gap-2">
                {LANDING_COVERAGE.exchanges.map((exchange) => (
                  <span
                    key={exchange.code}
                    className="inline-flex items-center gap-1.5 rounded-full border border-landing-border px-2.5 py-1 font-mono text-[0.6875rem] tracking-[0.12em] text-landing-text-muted uppercase"
                  >
                    <span
                      className={
                        exchange.status === "live"
                          ? "size-1.5 rounded-full bg-brand-gold"
                          : "size-1.5 rounded-full bg-landing-text-muted"
                      }
                    />
                    {exchange.label}{" "}
                    {exchange.status === "live" ? "live" : "soon"}
                  </span>
                ))}
              </span>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mx-auto w-full max-w-xl">
            <IndiaDotMap />
          </Reveal>
        </div>

        <Reveal
          delay={0.1}
          className="mt-16 border-t border-landing-border pt-10"
        >
          <h3 className="text-center font-mono text-xs tracking-[0.16em] text-landing-text-muted uppercase">
            Free charts for popular stocks
          </h3>
          <ul className="mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-x-5 gap-y-2">
            {POPULAR_STOCKS.map((stock) => (
              <li key={stock.symbol}>
                <Link
                  href={buildStockPageHref(stock.symbol, DEFAULT_EXCHANGE)}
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
