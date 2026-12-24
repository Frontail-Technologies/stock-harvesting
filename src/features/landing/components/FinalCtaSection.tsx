import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LANDING_COVERAGE } from "../lib/market-coverage";
import { LandingOpenWorkspaceLink } from "./LandingOpenWorkspaceLink";
import { Reveal } from "./Reveal";

const CANDLES = [
  { x: 20, low: 108, high: 82, open: 100, close: 90 },
  { x: 48, low: 104, high: 74, open: 92, close: 98, down: true },
  { x: 76, low: 98, high: 62, open: 94, close: 72 },
  { x: 104, low: 86, high: 54, open: 74, close: 62 },
  { x: 132, low: 80, high: 40, open: 66, close: 46 },
  { x: 160, low: 66, high: 26, open: 50, close: 32 },
];

function HarvestRiseArt({ className }: { className?: string }) {
  return (
    <svg viewBox="4 -22 222 140" className={className} aria-hidden="true">
      <path
        d="M10 112 C 70 104, 120 88, 214 30"
        fill="none"
        stroke="rgb(245 184 0 / 0.45)"
        strokeWidth="1.6"
        strokeDasharray="4 5"
        strokeLinecap="round"
      />
      <path
        d="M206 26 l10 2 -4 9"
        fill="none"
        stroke="rgb(245 184 0 / 0.7)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {CANDLES.map((candle) => {
        const top = Math.min(candle.open, candle.close);
        const height = Math.abs(candle.open - candle.close);
        return (
          <g key={candle.x}>
            <line
              x1={candle.x}
              x2={candle.x}
              y1={candle.high}
              y2={candle.low}
              stroke="#f5b800"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect
              x={candle.x - 7}
              y={top}
              width="14"
              height={Math.max(height, 4)}
              rx="2.5"
              fill={candle.down ? "#141414" : "#f5b800"}
              stroke="#f5b800"
              strokeWidth="2"
            />
          </g>
        );
      })}
      <g transform="translate(160 26)">
        <path
          d="M0 0 C 1 -8, 0 -14, 0 -20"
          fill="none"
          stroke="#f5b800"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {[0, 1, 2].map((index) => (
          <g key={index}>
            <ellipse
              cx={-3}
              cy={-22 - index * 6}
              rx="2.4"
              ry="4"
              transform={`rotate(-26 -3 ${-22 - index * 6})`}
              fill="#f5b800"
            />
            <ellipse
              cx={3}
              cy={-24 - index * 6}
              rx="2.4"
              ry="4"
              transform={`rotate(26 3 ${-24 - index * 6})`}
              fill="#f5b800"
            />
          </g>
        ))}
        <ellipse cx="0" cy="-42" rx="2.2" ry="4.2" fill="#f5b800" />
      </g>
    </svg>
  );
}

export function FinalCtaSection() {
  return (
    <section
      id="cta"
      className="landing-section relative"
      style={{ paddingBottom: "4rem" }}
      aria-labelledby="cta-heading"
    >
      <div className="landing-container relative">
        <Reveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#141414] px-6 py-10 text-white sm:px-10 md:py-12 lg:px-14">
          <div
            className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgb(255_255_255/0.14)_1px,transparent_1px)] [background-size:14px_14px] [mask-image:linear-gradient(to_right,transparent,black)]"
            aria-hidden="true"
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
            <div>
              <h2
                id="cta-heading"
                className="landing-section-heading text-balance"
                style={{ color: "#ffffff" }}
              >
                Let the market{" "}
                <span style={{ color: "var(--brand-gold)" }}>come to you</span>.
              </h2>
              <p className="mt-3 max-w-md text-base font-medium text-white/70">
                {LANDING_COVERAGE.stockCount} Indian stocks, sorted and kept up
                to date. Start with a free chart.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/charts"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-brand-gold px-6 text-sm font-bold text-brand-charcoal transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414] focus-visible:outline-none"
                >
                  Open free charts
                  <ArrowRight className="size-4" />
                </Link>
                <LandingOpenWorkspaceLink className="inline-flex h-12 items-center rounded-lg border border-white/25 px-6 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:outline-none" />
              </div>
            </div>

            <HarvestRiseArt className="hidden h-40 w-auto lg:block xl:h-44" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
