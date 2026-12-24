"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/utils/cn";
import { LANDING_COVERAGE, liveExchangeLabels } from "../lib/market-coverage";

const FAQ_ITEMS = [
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

export type FaqAccordionItem = {
  question: string;
  answer: string;
};

function FaqItem({
  panelId,
  index,
  question,
  answer,
  open,
  onToggle,
}: {
  panelId: string;
  index: number;
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border transition-colors",
        open
          ? "border-brand-gold bg-card shadow-sm"
          : "border-landing-border bg-card hover:border-landing-border-strong",
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center gap-4 rounded-2xl px-5 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-gold sm:px-6 sm:py-5"
      >
        <span className="font-mono text-sm text-landing-text-muted tabular-nums">
          {String(index + 1).padStart(3, "0")}
        </span>
        <span className="flex-1 text-base font-semibold text-foreground">
          {question}
        </span>
        {open ? (
          <Minus
            className="size-5 shrink-0 text-foreground"
            aria-hidden="true"
          />
        ) : (
          <Plus
            className="size-5 shrink-0 text-foreground"
            aria-hidden="true"
          />
        )}
      </button>
      <div
        id={panelId}
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 pl-[4.25rem] text-sm leading-relaxed text-landing-text-secondary sm:px-6 sm:pl-[4.6rem]">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FaqAccordion({
  items = FAQ_ITEMS,
}: {
  items?: FaqAccordionItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <FaqItem
          key={item.question}
          panelId={`${baseId}-answer-${i}`}
          index={i}
          question={item.question}
          answer={item.answer}
          open={openIndex === i}
          onToggle={() => setOpenIndex((prev) => (prev === i ? null : i))}
        />
      ))}
    </div>
  );
}
