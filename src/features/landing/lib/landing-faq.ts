import { LANDING_COVERAGE, liveExchangeLabels } from "./market-coverage";

export const LANDING_FAQ_ITEMS = [
  {
    question: "Is this investment advice?",
    answer:
      "No. Stock Harvesting is a research tool. It organises market data so you can review stocks faster. It never tells you to buy or sell.",
  },
  {
    question: "Which stocks are covered?",
    answer: `${LANDING_COVERAGE.stockCount} Indian listed stocks on ${liveExchangeLabels()}, with their indices and sectors. More exchanges will be added over time.`,
  },
  {
    question: "How often is the data updated?",
    answer:
      "Prices update every trading day after the close. Sector strength, weekly standouts and backtests update every Friday after the close.",
  },
  {
    question: "Is it free?",
    answer:
      "Yes. Charts, stock pages and share links need no sign-up. A free account adds sector strength, weekly standouts, backtests, watchlists and price alerts.",
  },
  {
    question: "Does it work on my phone?",
    answer:
      "Yes. Charts, the dashboard, watchlists and alerts all work on phones and tablets.",
  },
];
