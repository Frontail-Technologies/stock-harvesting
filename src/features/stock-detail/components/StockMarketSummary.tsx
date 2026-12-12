type StockMarketSummaryProps = {
  symbol: string;
  paragraphs: string[];
};

export function StockMarketSummary({ symbol, paragraphs }: StockMarketSummaryProps) {
  if (paragraphs.length === 0) return null;

  return (
    <section>
      <h2 className="text-lg font-semibold text-foreground">{symbol} share price today</h2>
      <div className="mt-2 flex max-w-3xl flex-col gap-2">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-sm leading-relaxed text-muted-foreground">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
