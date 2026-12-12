export type CoverageExchange = {
  code: string;
  label: string;
  status: "live" | "soon";
};

export const LANDING_COVERAGE = {
  stockCount: "5,000+",
  exchanges: [
    { code: "BSE", label: "BSE", status: "live" },
  ] as CoverageExchange[],
};

export const DEFAULT_EXCHANGE =
  LANDING_COVERAGE.exchanges.find((exchange) => exchange.status === "live")
    ?.code ?? "BSE";

export function liveExchangeLabels(): string {
  return LANDING_COVERAGE.exchanges
    .filter((exchange) => exchange.status === "live")
    .map((exchange) => exchange.label)
    .join(", ");
}

export const POPULAR_STOCKS: Array<{ symbol: string; name: string }> = [
  { symbol: "RELIANCE", name: "Reliance Industries" },
  { symbol: "HDFCBANK", name: "HDFC Bank" },
  { symbol: "TCS", name: "Tata Consultancy Services" },
  { symbol: "INFY", name: "Infosys" },
  { symbol: "ICICIBANK", name: "ICICI Bank" },
  { symbol: "ITC", name: "ITC" },
  { symbol: "SBIN", name: "State Bank of India" },
  { symbol: "BHARTIARTL", name: "Bharti Airtel" },
  { symbol: "LT", name: "Larsen & Toubro" },
  { symbol: "HINDUNILVR", name: "Hindustan Unilever" },
  { symbol: "KOTAKBANK", name: "Kotak Mahindra Bank" },
  { symbol: "AXISBANK", name: "Axis Bank" },
  { symbol: "BAJFINANCE", name: "Bajaj Finance" },
  { symbol: "MARUTI", name: "Maruti Suzuki" },
  { symbol: "SUNPHARMA", name: "Sun Pharmaceutical" },
  { symbol: "TITAN", name: "Titan Company" },
  { symbol: "ASIANPAINT", name: "Asian Paints" },
  { symbol: "HCLTECH", name: "HCL Technologies" },
  { symbol: "WIPRO", name: "Wipro" },
  { symbol: "NTPC", name: "NTPC" },
  { symbol: "TATASTEEL", name: "Tata Steel" },
  { symbol: "ULTRACEMCO", name: "UltraTech Cement" },
  { symbol: "POWERGRID", name: "Power Grid" },
  { symbol: "ADANIPORTS", name: "Adani Ports" },
];

export const HERO_STOCK_CHIPS = POPULAR_STOCKS.slice(0, 5);
