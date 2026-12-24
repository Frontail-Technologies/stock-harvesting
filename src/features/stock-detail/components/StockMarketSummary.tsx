import type { ReactNode } from "react";
import { LandingSectionHeading } from "@/features/landing/components";

type StockMarketSummaryProps = {
  symbol: string;
  paragraphs: string[];
  children?: ReactNode;
};

export function StockMarketSummary({
  symbol,
  paragraphs,
  children,
}: StockMarketSummaryProps) {
  if (paragraphs.length === 0 && !children) return null;

  return (
    <section
      className="landing-section relative"
      aria-labelledby="stock-overview-heading"
    >
      <div className="landing-container grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <LandingSectionHeading
            id="stock-overview-heading"
            eyebrow="Overview"
            title={["", symbol, " share price today"]}
          />
          <div className="mt-6 flex max-w-2xl flex-col gap-3">
            {paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[0.9375rem] leading-relaxed text-landing-text-secondary"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
