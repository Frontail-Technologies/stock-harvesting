import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCurrencyForExchange } from "@/features/currency/lib/currency-formatters";
import { Footer, Navbar } from "@/features/landing/components";
import {
  buildStockMetaDescription,
  buildStockPageHref,
  describeStockName,
  fetchPublicExchanges,
  fetchPublicStockSummary,
  normalizeStockRouteParams,
  StockDetailPage,
} from "@/features/stock-detail";

type RouteParams = { exchange: string; symbol: string };

const STOCK_DETAIL_NAV_LINKS = [
  { label: "Charts", href: "/charts" },
  { label: "Features", href: "/#features" },
  { label: "Stocks", href: "/#stocks" },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { exchange, symbol } = await params;
  const normalized = normalizeStockRouteParams(exchange, symbol);

  if (!normalized) {
    return {
      title: "Stock Not Found",
      robots: { index: false, follow: false },
    };
  }

  const [summary, exchanges] = await Promise.all([
    fetchPublicStockSummary(normalized.symbol, normalized.exchange),
    fetchPublicExchanges(),
  ]);

  if (!summary) {
    return {
      title: "Stock Not Found",
      robots: { index: false, follow: false },
    };
  }

  const currency = getCurrencyForExchange(normalized.exchange, exchanges);
  const name = describeStockName(summary);
  const title = `${name} Share Price Today, Chart & History`;
  const description = buildStockMetaDescription(summary, currency);
  const canonical = buildStockPageHref(normalized.symbol, normalized.exchange);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: "website" },
    robots: { index: summary.indexable, follow: true },
  };
}

export default async function StockDetailRoute({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { exchange, symbol } = await params;
  const normalized = normalizeStockRouteParams(exchange, symbol);

  if (!normalized) {
    notFound();
  }

  return (
    <div className="landing-root flex min-h-dvh flex-col text-foreground">
      <Navbar links={STOCK_DETAIL_NAV_LINKS} sticky />
      <main className="flex-1">
        <div className="landing-container pt-8 pb-16 sm:pt-10 sm:pb-20">
          <StockDetailPage
            symbol={normalized.symbol}
            exchange={normalized.exchange}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
