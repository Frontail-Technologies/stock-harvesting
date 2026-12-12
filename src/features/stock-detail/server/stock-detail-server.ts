import { API_ROUTES } from "@/features/api/constants/api-routes";
import type { MarketExchangeInfo, MarketExchangesResponse } from "@/features/market";
import type { Candle } from "@/types/market";
import type { PublicIndexableStock, PublicStockSummary } from "../types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

const SUMMARY_REVALIDATE_SECONDS = 1800;
const CANDLES_REVALIDATE_SECONDS = 86400;
const EXCHANGES_REVALIDATE_SECONDS = 86400;

type ApiEnvelope<T> = { data: T };

async function publicApiGet<T>(
  path: string,
  init: { next: { revalidate: number; tags: string[] } } | { cache: "no-store" },
): Promise<T | null> {
  const response = await fetch(`${API_BASE_URL}${path}`, init);

  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error(`Public stock-detail fetch failed: ${path} (${response.status})`);
  }

  const body = (await response.json()) as ApiEnvelope<T>;
  return body.data;
}

export function publicStockTag(exchange: string, symbol: string): string {
  return `public-stock:${exchange}:${symbol}`;
}

export function publicStockCandlesTag(exchange: string, symbol: string): string {
  return `public-stock-candles:${exchange}:${symbol}`;
}

export async function fetchPublicStockSummary(
  symbol: string,
  exchange: string,
): Promise<PublicStockSummary | null> {
  const query = new URLSearchParams({ exchange });
  return publicApiGet<PublicStockSummary>(
    `${API_ROUTES.marketData.publicStockSummary(symbol)}?${query.toString()}`,
    { next: { revalidate: SUMMARY_REVALIDATE_SECONDS, tags: [publicStockTag(exchange, symbol)] } },
  );
}

export async function fetchPublicDailyCandles(
  symbol: string,
  exchange: string,
): Promise<Candle[]> {
  const query = new URLSearchParams({ exchange });
  const result = await publicApiGet<{ candles: Candle[] }>(
    `${API_ROUTES.marketData.publicCandles(symbol)}?${query.toString()}`,
    { next: { revalidate: CANDLES_REVALIDATE_SECONDS, tags: [publicStockCandlesTag(exchange, symbol)] } },
  );

  return result?.candles ?? [];
}

export async function fetchPublicExchanges(): Promise<MarketExchangeInfo[]> {
  const result = await publicApiGet<MarketExchangesResponse>(API_ROUTES.marketData.exchanges, {
    next: { revalidate: EXCHANGES_REVALIDATE_SECONDS, tags: ["public-stock-exchanges"] },
  });

  return result?.exchanges ?? [];
}

export async function fetchPublicIndexableStocks(): Promise<PublicIndexableStock[]> {
  try {
    const result = await publicApiGet<{ stocks: PublicIndexableStock[] }>(
      API_ROUTES.marketData.publicIndexableStocks,
      { cache: "no-store" },
    );
    return result?.stocks ?? [];
  } catch {
    return [];
  }
}
