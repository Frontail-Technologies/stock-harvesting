import { notFound } from "next/navigation";
import { getCurrencyForExchange } from "@/features/currency/lib/currency-formatters";
import type { Stock } from "@/types/market";
import { buildStockFaq, buildStockSummaryParagraphs } from "../lib/stock-detail-copy";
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
import { StockMarketSummary } from "./StockMarketSummary";
import { StockPeers } from "./StockPeers";
import { StockPerformance } from "./StockPerformance";
import { StockPublicChart } from "./StockPublicChart";
import { StockRangeSummary } from "./StockRangeSummary";
import { StockRecentSessions } from "./StockRecentSessions";
import { StockStructuredData } from "./StockStructuredData";

type StockDetailPageProps = {
  symbol: string;
  exchange: string;
};

export async function StockDetailPage({ symbol, exchange }: StockDetailPageProps) {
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
      <StockStructuredData symbol={symbol} exchange={exchange} displayName={displayName} faq={faq} />

      <div className="flex flex-col gap-5">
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

        <StockRangeSummary
          dayRange={latest ? { low: latest.low, high: latest.high, current: latest.close } : null}
          fiftyTwoWeekRange={
            latest && fiftyTwoWeek ? { low: fiftyTwoWeek.low, high: fiftyTwoWeek.high, current: latest.close } : null
          }
          currency={currency}
        />
      </div>

      <div className="mt-6">
        <StockPublicChart
          symbol={symbol}
          exchange={exchange}
          currency={currency}
          candles={candles}
          fullChartHref={buildFullChartHref(symbol, exchange)}
        />
      </div>

      <div className="[&>section]:py-5 sm:[&>section]:py-7">
        <StockMarketSummary symbol={symbol} paragraphs={buildStockSummaryParagraphs(summary, currency)} />

        <StockPerformance symbol={symbol} performance={summary.performance} />

        <StockRecentSessions symbol={symbol} sessions={summary.recentSessions} currency={currency} />

        <StockCollections symbol={symbol} collections={summary.collections} />

        <StockPeers
          exchange={exchange}
          groupLabel={summary.stock.industry ?? summary.stock.sector}
          peers={summary.peers}
          currency={currency}
        />

        {faq.length > 0 && <StockFaq items={faq} />}
      </div>

      <StockAnalysisUnlock symbol={symbol} />
    </div>
  );
}
