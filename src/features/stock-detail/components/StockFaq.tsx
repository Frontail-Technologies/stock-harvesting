import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  FaqAccordion,
  LandingSectionHeading,
} from "@/features/landing/components";
import type { StockFaqItem } from "../types";

type StockFaqProps = {
  symbol: string;
  items: StockFaqItem[];
  fullChartHref: string;
};

export function StockFaq({ symbol, items, fullChartHref }: StockFaqProps) {
  return (
    <section
      className="landing-section landing-tint relative"
      aria-labelledby="stock-faq-heading"
    >
      <div className="landing-container grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <LandingSectionHeading
            id="stock-faq-heading"
            eyebrow="FAQ"
            title={["Questions about ", symbol, "?"]}
            lead="Quick answers from the latest closing data on this page."
          />
          <Link
            href={fullChartHref}
            className="landing-btn-primary landing-btn-lg mt-8 inline-flex items-center gap-2"
          >
            Open full chart
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}
