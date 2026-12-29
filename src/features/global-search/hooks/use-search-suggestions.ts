"use client";

import { useMemo } from "react";
import { useQueries } from "@tanstack/react-query";
import { queryKeys } from "@/features/api";
import {
  useCollectionWeeklyStrongStocks,
  useMarketCollections,
} from "@/features/market-collections";
import { normalizeStocks, searchStocksApi } from "@/features/market-data";
import type { Stock } from "@/types/market";
import { useRecentStocksStore } from "../stores/recent-stocks-store";

const MOVER_COUNT = 4;
const PRICE_SEARCH_LIMIT = 5;
const PRICE_STALE_TIME_MS = 10 * 60_000;

export function stockKey(stock: { exchange: string; symbol: string }): string {
  return `${stock.exchange}:${stock.symbol}`;
}

export function useSearchSuggestions() {
  const recentStocks = useRecentStocksStore((state) => state.recentStocks);
  const { collections } = useMarketCollections({});
  const segment = collections[0] ?? null;
  const { items } = useCollectionWeeklyStrongStocks({ code: segment?.code ?? "" });

  const recentPrices = useQueries({
    queries: recentStocks.map((stock) => ({
      queryKey: queryKeys.marketData.stockSearch({
        query: stock.symbol,
        limit: PRICE_SEARCH_LIMIT,
        exchange: stock.exchange,
      }),
      queryFn: async () => {
        const response = await searchStocksApi({
          q: stock.symbol,
          limit: PRICE_SEARCH_LIMIT,
          exchange: stock.exchange,
        });
        return normalizeStocks(response.stocks);
      },
      retry: false,
      staleTime: PRICE_STALE_TIME_MS,
    })),
    combine: (results) => results.flatMap((result) => result.data ?? []),
  });

  const harvestSectors = useMemo(
    () => new Map(items.map((item) => [stockKey(item), item.sector])),
    [items],
  );

  const recent = useMemo<Stock[]>(
    () =>
      recentStocks.map(
        (stock) =>
          recentPrices.find((priced) => stockKey(priced) === stockKey(stock)) ?? {
            ...stock,
            close: 0,
            changePct: null,
            volume: 0,
            hasMarketData: false,
          },
      ),
    [recentStocks, recentPrices],
  );

  const movers = useMemo<Stock[]>(() => {
    const recentKeys = new Set(recentStocks.map(stockKey));
    return items
      .filter((item) => !recentKeys.has(stockKey(item)))
      .sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct))
      .slice(0, MOVER_COUNT)
      .map((item) => ({
        symbol: item.symbol,
        name: item.name,
        exchange: item.exchange,
        close: item.close,
        changePct: item.changePct,
        volume: item.volume,
        hasMarketData: true,
      }));
  }, [items, recentStocks]);

  return { recent, movers, harvestSectors, segmentName: segment?.name ?? null };
}
