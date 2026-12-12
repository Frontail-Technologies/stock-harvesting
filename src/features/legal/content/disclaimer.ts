import { SUPPORT_EMAIL } from "../constants";
import type { LegalDocumentContent } from "../types";

export const DISCLAIMER: LegalDocumentContent = {
  title: "Disclaimer",
  description:
    "Stock Harvesting is a research tool, not investment advice. Read this before using any data, chart, screening result or backtest.",
  intro: [
    "Stock Harvesting is a research and chart-review tool. Please read this disclaimer carefully before relying on anything you see on the website or in the app.",
  ],
  sections: [
    {
      heading: "Not investment advice",
      paragraphs: [
        "Nothing on Stock Harvesting is investment advice, a research report, or a recommendation or solicitation to buy, sell or hold any security. Screening results, highlights, backtests, charts and other content are provided for information and education only and do not take your financial situation, objectives or risk tolerance into account.",
        "Before making an investment decision, do your own research and consider consulting an investment adviser registered with the Securities and Exchange Board of India (SEBI).",
      ],
    },
    {
      heading: "Screening results and backtests",
      paragraphs: [
        "Screening results show which stocks matched our methodology on historical price data. Backtests are hypothetical: they apply that methodology to past data and do not reflect actual trades, transaction costs, taxes, slippage or liquidity. Past performance, whether actual or simulated, does not guarantee future results.",
      ],
    },
    {
      heading: "Market data",
      paragraphs: [
        "Prices and other market data come from third-party providers and may be delayed, incomplete or inaccurate. Data is not real-time unless clearly stated. Always verify prices with your broker or the exchange before acting on them.",
      ],
    },
    {
      heading: "Investment risk",
      paragraphs: [
        "Investing in securities involves risk, including the possible loss of the money you invest. Read all related documents carefully before investing. You are solely responsible for your investment decisions and their outcomes.",
      ],
    },
    {
      heading: "No trading or custody",
      paragraphs: [
        "Stock Harvesting does not execute trades, does not act as a broker, and never holds your funds or securities.",
      ],
    },
    {
      heading: "Advertising and third parties",
      paragraphs: [
        "Advertisements and third-party links shown on the site are not endorsements. We are not responsible for third-party products, services or content.",
      ],
    },
    {
      heading: "Questions",
      paragraphs: [`If anything here is unclear, write to ${SUPPORT_EMAIL}.`],
    },
  ],
};
