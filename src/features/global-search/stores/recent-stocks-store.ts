"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Stock } from "@/types/market";

const MAX_RECENT_STOCKS = 4;

export type RecentStock = Pick<Stock, "symbol" | "name" | "exchange">;

type RecentStocksState = {
  recentStocks: RecentStock[];
  addRecentStock: (stock: RecentStock) => void;
  clearRecentStocks: () => void;
};

export const useRecentStocksStore = create<RecentStocksState>()(
  persist(
    (set) => ({
      recentStocks: [],
      addRecentStock: ({ symbol, name, exchange }) =>
        set((state) => ({
          recentStocks: [
            { symbol, name, exchange },
            ...state.recentStocks.filter(
              (stock) => stock.symbol !== symbol || stock.exchange !== exchange,
            ),
          ].slice(0, MAX_RECENT_STOCKS),
        })),
      clearRecentStocks: () => set({ recentStocks: [] }),
    }),
    { name: "stock-harvesting-recent-searches" },
  ),
);
