import { StockSectionHeading } from "./StockSectionHeading";

type StockMarketSummaryProps = {
  symbol: string;
  paragraphs: string[];
};

export function StockMarketSummary({
  symbol,
  paragraphs,
}: StockMarketSummaryProps) {
  if (paragraphs.length === 0) return null;

  return (
    <section>
      <StockSectionHeading title={`${symbol} share price today`} />
      <div className="mt-3 flex max-w-3xl flex-col gap-2.5">
        {paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="text-[0.9375rem] leading-relaxed text-landing-text-secondary"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
