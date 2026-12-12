export type WidgetExampleRow = { label: string; value: number };

export type WidgetExample = { title: string; rows: WidgetExampleRow[] };

export const WIDGET_EXAMPLES: WidgetExample[] = [
  {
    title: "Index Harvest",
    rows: [
      { label: "BSE TECK", value: 7.61 },
      { label: "BSE IT", value: 6.6 },
      { label: "SNSX50", value: 6.46 },
      { label: "BSE FOCIT", value: 6.37 },
      { label: "BSE 200", value: 6.21 },
      { label: "BSE REALTY", value: -1.42 },
      { label: "BSE METAL", value: -2.85 },
    ],
  },
  {
    title: "Sector Harvest",
    rows: [
      { label: "Construction", value: 1.74 },
      { label: "Oil, Gas & Fuels", value: 1.66 },
      { label: "Information Technology", value: 1.63 },
      { label: "Automobile", value: -0.04 },
      { label: "Power", value: -1.86 },
      { label: "Chemicals", value: -1.89 },
      { label: "Capital Goods", value: -6.71 },
    ],
  },
  {
    title: "Industry Harvest",
    rows: [
      { label: "Banks", value: 6.82 },
      { label: "Gas", value: 6.27 },
      { label: "Telecom - Services", value: 5.03 },
      { label: "Capital Markets", value: 4.73 },
      { label: "Healthcare Services", value: 4.61 },
      { label: "Retailing", value: 4.1 },
      { label: "Aerospace & Defense", value: 3.79 },
    ],
  },
  {
    title: "Stock Harvest",
    rows: [
      { label: "NORTHWIND", value: 17.36 },
      { label: "SAHYADRI", value: 16.22 },
      { label: "KONKANPH", value: 15.97 },
      { label: "INDUSPWR", value: 15.1 },
      { label: "VEDANTSTL", value: 14.47 },
      { label: "DECCANBIO", value: 13.16 },
      { label: "MALABARIT", value: 12.29 },
    ],
  },
];

export type HarvestExampleRow = {
  symbol: string;
  name: string;
  close: number;
  changePct: number;
  returnPct: number;
  inSince: string;
  volume: string;
};

export const HARVEST_EXAMPLE_ROWS: HarvestExampleRow[] = [
  {
    symbol: "NORTHWIND",
    name: "Northwind Infra Ltd",
    close: 1284.5,
    changePct: 4.82,
    returnPct: 18.4,
    inSince: "06 Nov 2026",
    volume: "3.42L",
  },
  {
    symbol: "SAHYADRI",
    name: "Sahyadri Chemicals Ltd",
    close: 642.1,
    changePct: 3.1,
    returnPct: 12.7,
    inSince: "13 Nov 2026",
    volume: "1.88L",
  },
  {
    symbol: "KONKANPH",
    name: "Konkan Pharma Ltd",
    close: 2118,
    changePct: 2.64,
    returnPct: 9.3,
    inSince: "20 Nov 2026",
    volume: "96.4K",
  },
  {
    symbol: "INDUSPWR",
    name: "Indus Power Ltd",
    close: 418.75,
    changePct: 2.11,
    returnPct: 7.9,
    inSince: "27 Nov 2026",
    volume: "5.12L",
  },
  {
    symbol: "VEDANTSTL",
    name: "Vedant Steel Ltd",
    close: 186.4,
    changePct: 1.94,
    returnPct: 5.2,
    inSince: "04 Dec 2026",
    volume: "8.70L",
  },
  {
    symbol: "DECCANBIO",
    name: "Deccan Biotech Ltd",
    close: 932.2,
    changePct: 1.42,
    returnPct: 3.8,
    inSince: "11 Dec 2026",
    volume: "61.2K",
  },
];

export const PERFORMANCE_EXAMPLE = {
  primary: [
    { label: "Hit Ratio", value: "62.5%" },
    { label: "Total Return", value: "+48.2%", tone: "positive" as const },
    { label: "Max Drawdown", value: "-9.4%", tone: "negative" as const },
    { label: "Profit Factor", value: "2.31" },
    { label: "Signals", value: "16" },
    { label: "Avg Holding", value: "34D" },
  ],
  secondary: [
    { label: "Largest Winner", value: "+21.6%", tone: "positive" as const },
    { label: "Largest Loser", value: "-6.8%", tone: "negative" as const },
  ],
};

export const WATCHLIST_EXAMPLE = [
  {
    symbol: "NORTHWIND",
    name: "Northwind Infra",
    close: 1284.5,
    changePct: 4.82,
    alert: 1300,
  },
  {
    symbol: "SAHYADRI",
    name: "Sahyadri Chemicals",
    close: 642.1,
    changePct: 3.1,
  },
  {
    symbol: "KONKANPH",
    name: "Konkan Pharma",
    close: 2118,
    changePct: -0.86,
    alert: 2050,
  },
  {
    symbol: "MALABARIT",
    name: "Malabar IT Services",
    close: 744.3,
    changePct: 1.27,
  },
];

export const BACKTEST_EXAMPLE_SECTORS = [
  "Financial Services",
  "Information Technology",
  "Automobile",
  "Healthcare",
  "Consumer Durables",
  "Realty",
];

export type BacktestExampleWeek = {
  weekEnding: string;
  sectors: { sector: string; count: number }[];
  total: number;
};

const BACKTEST_LAST_WEEK_UTC = Date.UTC(2026, 11, 11);
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function buildBacktestExampleWeeks(
  count: number,
  seed = 7,
): BacktestExampleWeek[] {
  let state = seed;
  const next = () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
  const weeks: BacktestExampleWeek[] = [];
  for (let index = 0; index < count; index += 1) {
    const wave = 0.55 + 0.45 * Math.sin((index / count) * Math.PI * 3.2 - 0.6);
    const sectors = BACKTEST_EXAMPLE_SECTORS.map((sector, sectorIndex) => ({
      sector,
      count: Math.max(
        0,
        Math.round(wave * (5 - sectorIndex * 0.6) + (next() - 0.35) * 3),
      ),
    })).filter((entry) => entry.count > 0);
    const weekEnding = new Date(
      BACKTEST_LAST_WEEK_UTC - (count - 1 - index) * WEEK_MS,
    )
      .toISOString()
      .slice(0, 10);
    weeks.push({
      weekEnding,
      sectors,
      total: sectors.reduce((sum, entry) => sum + entry.count, 0),
    });
  }
  return weeks;
}

export type MembershipExampleRow = { symbol: string; name: string };

export const MEMBERSHIP_EXAMPLE = {
  entered: [
    { symbol: "DECCANBIO", name: "Deccan Biotech Ltd" },
    { symbol: "VEDANTSTL", name: "Vedant Steel Ltd" },
    { symbol: "MALABARIT", name: "Malabar IT Services" },
  ] satisfies MembershipExampleRow[],
  exited: [
    { symbol: "SUNDERWAVE", name: "Sunderwave Textiles Ltd" },
    { symbol: "PALASHFIN", name: "Palash Finance Ltd" },
  ] satisfies MembershipExampleRow[],
};
