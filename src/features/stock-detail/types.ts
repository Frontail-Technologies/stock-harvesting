export type PublicStockPerformancePeriod = "1W" | "1M" | "3M" | "6M" | "1Y";

export type PublicStockSession = {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

export type PublicStockLatestSession = {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  previousClose: number | null;
  change: number | null;
  changePct: number | null;
};

export type PublicStockFiftyTwoWeek = {
  high: number;
  highDate: string;
  low: number;
  lowDate: string;
  fromHighPct: number | null;
};

export type PublicStockPeer = {
  symbol: string;
  name: string;
  close: number;
  changePct: number | null;
};

export type PublicStockCollection = {
  code: string;
  name: string;
};

export type PublicStockSummary = {
  stock: {
    symbol: string;
    exchange: string;
    name: string;
    sector: string | null;
    industry: string | null;
  };
  latest: PublicStockLatestSession | null;
  fiftyTwoWeek: PublicStockFiftyTwoWeek | null;
  performance: Array<{ period: PublicStockPerformancePeriod; changePct: number | null }>;
  recentSessions: PublicStockSession[];
  collections: PublicStockCollection[];
  peers: PublicStockPeer[];
  indexable: boolean;
};

export type PublicIndexableStock = {
  symbol: string;
  exchange: string;
  lastModified: string | null;
};

export type StockFaqItem = {
  question: string;
  answer: string;
};
