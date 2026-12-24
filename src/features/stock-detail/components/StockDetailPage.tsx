import { notFound } from "next/navigation";
import { getCurrencyForExchange } from "@/features/currency/lib/currency-formatters";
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

  return (
    <div className="flex flex-col">
      <StockStructuredData
        symbol={symbol}
        exchange={exchange}
        displayName={displayName}
        faq={faq}
      />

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

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <StockPublicChart
          symbol={symbol}
          exchange={exchange}
          currency={currency}
          candles={candles}
          fullChartHref={buildFullChartHref(symbol, exchange)}
        />

        <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <StockKeyStats
            latest={latest}
            fiftyTwoWeek={fiftyTwoWeek}
            currency={currency}
          />
          <StockCollections symbol={symbol} collections={summary.collections} />
          <StockAnalysisUnlock symbol={symbol} />
        </aside>

        <div className="flex min-w-0 flex-col gap-12 pt-4 sm:gap-14">
          <StockMarketSummary
            symbol={symbol}
            paragraphs={buildStockSummaryParagraphs(summary, currency)}
          />
          <StockPerformance symbol={symbol} performance={summary.performance} />
          <StockRecentSessions
            symbol={symbol}
            sessions={summary.recentSessions}
            currency={currency}
          />
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-14 border-t border-landing-border pt-14">
        <StockPeers
          exchange={exchange}
          groupLabel={summary.stock.industry ?? summary.stock.sector}
          peers={summary.peers}
          currency={currency}
        />
        {faq.length > 0 && <StockFaq items={faq} />}
      </div>
    </div>
  );
}
