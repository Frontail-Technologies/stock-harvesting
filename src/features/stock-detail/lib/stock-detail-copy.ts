import { formatCurrencyValue } from "@/features/currency/lib/currency-formatters";
import { formatMediumDate } from "@/features/dashboard/lib/format-as-of-date";
import type { PublicStockSummary, StockFaqItem } from "../types";

const VOLUME_FORMATTER = new Intl.NumberFormat("en-IN");

export function formatStockVolume(value: number): string {
  return VOLUME_FORMATTER.format(value);
}

export function formatSignedPct(value: number | null): string {
  if (value === null) return "—";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function describeStockName(summary: PublicStockSummary): string {
  const { name, symbol } = summary.stock;
  return name && name !== symbol ? `${name} (${symbol})` : symbol;
}

function describeDirection(changePct: number): string {
  if (changePct > 0) return `up ${changePct.toFixed(2)}%`;
  if (changePct < 0) return `down ${Math.abs(changePct).toFixed(2)}%`;
  return "unchanged";
}

export function buildStockSummaryParagraphs(summary: PublicStockSummary, currency: string): string[] {
  const { latest, fiftyTwoWeek } = summary;
  if (!latest) return [];
  const name = describeStockName(summary);
  const exchange = summary.stock.exchange;
  const paragraphs: string[] = [];

  const sessionSentence = latest.changePct !== null
    ? `${name} closed at ${formatCurrencyValue(latest.close, currency)} on ${exchange} on ${formatMediumDate(latest.date)}, ${describeDirection(latest.changePct)} from the previous close of ${formatCurrencyValue(latest.previousClose ?? latest.close, currency)}.`
    : `${name} closed at ${formatCurrencyValue(latest.close, currency)} on ${exchange} on ${formatMediumDate(latest.date)}.`;
  paragraphs.push(
    `${sessionSentence} The day's range was ${formatCurrencyValue(latest.low, currency)} to ${formatCurrencyValue(latest.high, currency)}, with ${formatStockVolume(latest.volume)} shares traded.`,
  );

  if (fiftyTwoWeek) {
    const fromHigh = fiftyTwoWeek.fromHighPct !== null && fiftyTwoWeek.fromHighPct < 0
      ? ` The latest close is ${Math.abs(fiftyTwoWeek.fromHighPct).toFixed(2)}% below the 52-week high.`
      : fiftyTwoWeek.fromHighPct === 0
        ? " The latest close is at its 52-week high."
        : "";
    paragraphs.push(
      `Over the last 52 weeks the stock traded between a low of ${formatCurrencyValue(fiftyTwoWeek.low, currency)} on ${formatMediumDate(fiftyTwoWeek.lowDate)} and a high of ${formatCurrencyValue(fiftyTwoWeek.high, currency)} on ${formatMediumDate(fiftyTwoWeek.highDate)}.${fromHigh}`,
    );
  }

  const classification = [summary.stock.sector, summary.stock.industry].filter(Boolean);
  if (classification.length > 0 || summary.collections.length > 0) {
    const sector = classification.length > 0 ? ` is classified under ${classification.join(" / ")}` : "";
    const membership = summary.collections.length > 0
      ? `${sector ? " and" : ""} is a constituent of ${summary.collections.map((collection) => collection.name).join(", ")}`
      : "";
    paragraphs.push(`${summary.stock.symbol}${sector}${membership}.`);
  }

  return paragraphs;
}

export function buildStockMetaDescription(summary: PublicStockSummary, currency: string): string {
  const name = describeStockName(summary);
  const { latest, fiftyTwoWeek } = summary;
  if (!latest) return `${name} share price chart and daily price history on ${summary.stock.exchange}.`;
  const change = latest.changePct !== null ? ` (${formatSignedPct(latest.changePct)})` : "";
  const range = fiftyTwoWeek
    ? ` 52-week range ${formatCurrencyValue(fiftyTwoWeek.low, currency)} - ${formatCurrencyValue(fiftyTwoWeek.high, currency)}.`
    : "";
  return `${name} share price today: ${formatCurrencyValue(latest.close, currency)}${change} on ${summary.stock.exchange} as of ${formatMediumDate(latest.date)}.${range} Free daily chart, performance and price history.`;
}

export function buildStockFaq(summary: PublicStockSummary, currency: string): StockFaqItem[] {
  const name = describeStockName(summary);
  const { latest, fiftyTwoWeek } = summary;
  const items: StockFaqItem[] = [];

  if (latest) {
    items.push({
      question: `What is the share price of ${name} today?`,
      answer: `${name} last closed at ${formatCurrencyValue(latest.close, currency)} on ${summary.stock.exchange} on ${formatMediumDate(latest.date)}${latest.changePct !== null ? `, a change of ${formatSignedPct(latest.changePct)} from the previous session` : ""}.`,
    });
  }

  if (fiftyTwoWeek) {
    items.push({
      question: `What is the 52-week high and low of ${summary.stock.symbol}?`,
      answer: `The 52-week high is ${formatCurrencyValue(fiftyTwoWeek.high, currency)} (${formatMediumDate(fiftyTwoWeek.highDate)}) and the 52-week low is ${formatCurrencyValue(fiftyTwoWeek.low, currency)} (${formatMediumDate(fiftyTwoWeek.lowDate)}).`,
    });
  }

  const oneYear = summary.performance.find((entry) => entry.period === "1Y");
  if (oneYear && oneYear.changePct !== null) {
    items.push({
      question: `How has ${summary.stock.symbol} performed over the last year?`,
      answer: `${summary.stock.symbol} has returned ${formatSignedPct(oneYear.changePct)} over the last year, based on daily closing prices.`,
    });
  }

  if (summary.stock.sector || summary.stock.industry) {
    items.push({
      question: `Which sector does ${summary.stock.symbol} belong to?`,
      answer: `${name} is classified under ${[summary.stock.sector, summary.stock.industry].filter(Boolean).join(" / ")}.`,
    });
  }

  if (summary.collections.length > 0) {
    items.push({
      question: `Which indices include ${summary.stock.symbol}?`,
      answer: `${summary.stock.symbol} is a constituent of ${summary.collections.map((collection) => collection.name).join(", ")}.`,
    });
  }

  return items;
}
