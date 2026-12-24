import { notFound } from "next/navigation";
import { getCurrencyForExchange } from "@/features/currency/lib/currency-formatters";
import { FinalCtaSection } from "@/features/landing/components";
import { HarvestField } from "@/features/landing/components/HarvestField";
import type { Stock } from "@/types/market";
import {
  buildStockFaq,
  buildStockSummaryParagraphs,
} from "../lib/stock-detail-copy";
import { buildFullChartHref } from "../lib/stock-detail-links";
import {
  fetchPublicDailyCandles,
  fetchPublicExchanges,
  fetchPublicStockSummary,
} from "../server/stock-detail-server";
import { StockAnalysisUnlock } from "./StockAnalysisUnlock";
import { StockCollections } from "./StockCollections";
import { StockDetailHeader } from "./StockDetailHeader";
import { StockFaq } from "./StockFaq";
import { StockKeyStats } from "./StockKeyStats";
import { StockMarketSummary } from "./StockMarketSummary";
import { StockPeers } from "./StockPeers";
import { StockPerformance } from "./StockPerformance";
import { StockPublicChart } from "./StockPublicChart";
import { StockRecentSessions } from "./StockRecentSessions";
import { StockStructuredData } from "./StockStructuredData";

type StockDetailPageProps = {
  symbol: string;
  exchange: string;
};

export async function StockDetailPage({
  symbol,
  exchange,
}: StockDetailPageProps) {
  const [summary, candles, exchanges] = await Promise.all([
    fetchPublicStockSummary(symbol, exchange),
    fetchPublicDailyCandles(symbol, exchange),
    fetchPublicExchanges(),
  ]);

  if (!summary) {
    notFound();
  }

  const currency = getCurrencyForExchange(exchange, exchanges);
  const { latest, fiftyTwoWeek } = summary;
  const displayName = summary.stock.name || symbol;
  const stock: Stock = {
    symbol,
    exchange,
    name: summary.stock.name,
    close: latest?.close ?? 0,
    changePct: latest?.changePct ?? null,
    volume: latest?.volume ?? 0,
    hasMarketData: latest !== null,
  };
  const faq = buildStockFaq(summary, currency);

  const fullChartHref = buildFullChartHref(symbol, exchange);

  return (
    <div className="flex flex-col">
      <StockStructuredData
        symbol={symbol}
        exchange={exchange}
        displayName={displayName}
        faq={faq}
      />

      <section
        className="relative overflow-hidden pt-8 pb-4 sm:pt-10 md:pb-6"
        aria-labelledby="stock-heading"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        >
          <HarvestField className="absolute inset-0" columns={90} rows={22} />
        </div>

        <div className="landing-container relative">
          <StockDetailHeader
            stock={stock}
            companyName={summary.stock.name}
            price={latest?.close ?? null}
            changeAbs={latest?.change ?? null}
            changePct={latest?.changePct ?? null}
            priceDate={latest?.date ?? null}
            sector={summary.stock.sector}
            industry={summary.stock.industry}
            currency={currency}
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
            <StockPublicChart
              symbol={symbol}
              exchange={exchange}
              currency={currency}
              candles={candles}
              fullChartHref={fullChartHref}
            />

            <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
              <StockKeyStats
                latest={latest}
                fiftyTwoWeek={fiftyTwoWeek}
                currency={currency}
              />
              <StockCollections
                symbol={symbol}
                collections={summary.collections}
              />
            </aside>

            <div className="lg:col-span-2">
              <StockAnalysisUnlock symbol={symbol} />
            </div>
          </div>
        </div>
      </section>

      <StockMarketSummary
        symbol={symbol}
        paragraphs={buildStockSummaryParagraphs(summary, currency)}
      >
        <StockPerformance symbol={symbol} performance={summary.performance} />
      </StockMarketSummary>

      <StockRecentSessions
        symbol={symbol}
        sessions={summary.recentSessions}
        currency={currency}
      />

      <StockPeers
        exchange={exchange}
        groupLabel={summary.stock.industry ?? summary.stock.sector}
        peers={summary.peers}
        currency={currency}
      />

      {faq.length > 0 && (
        <StockFaq symbol={symbol} items={faq} fullChartHref={fullChartHref} />
      )}

      <FinalCtaSection />
    </div>
  );
}
