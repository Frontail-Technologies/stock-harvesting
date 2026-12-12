"use client";

import { useState } from "react";
import { cn } from "@/utils/cn";
import { LANDING_COVERAGE, liveExchangeLabels } from "../lib/market-coverage";

const FAQ_ITEMS = [
  {
    question: "Is this investment advice?",
    answer:
      "No. Stock Harvesting is a research tool. It shows which stocks qualified in a weekly scan and lets you review them on a chart. It never tells you to buy or sell.",
  },
  {
    question: "Which stocks are covered?",
    answer: `${LANDING_COVERAGE.stockCount} Indian listed stocks on ${liveExchangeLabels()}, with their indices and sectors. More exchanges will be added over time.`,
  },
  {
    question: "When does the weekly list update?",
    answer:
      "Every Friday, after the market closes. Prices on the charts update every trading day.",
  },
  {
    question: "Is it free?",
    answer:
      "Charts for every covered stock are free, with no card and no sign-up. A free account opens the weekly list, watchlists and alerts.",
  },
  {
    question: "Does it work on my phone?",
    answer:
      "Yes. The charts, the dashboard and the weekly list all work on phones and tablets.",
  },
];

function FaqItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="landing-faq-item">
      <button
        type="button"
        className="landing-faq-trigger cursor-pointer"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span className="landing-faq-question">{question}</span>
        <span className="landing-faq-icon" aria-hidden="true">
          {open ? "-" : "+"}
        </span>
      </button>

      <div
        className={cn("landing-faq-answer", open && "landing-faq-answer-open")}
      >
        <p className="landing-faq-answer-inner">{answer}</p>
      </div>
    </div>
  );
}

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="landing-faq-list">
      {FAQ_ITEMS.map((item, i) => (
        <FaqItem
          key={item.question}
          question={item.question}
          answer={item.answer}
          open={openIndex === i}
          onToggle={() => setOpenIndex((prev) => (prev === i ? null : i))}
        />
      ))}
    </div>
  );
}
