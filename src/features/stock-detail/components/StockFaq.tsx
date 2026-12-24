import { FaqAccordion } from "@/features/landing/components";
import type { StockFaqItem } from "../types";
import { StockSectionHeading } from "./StockSectionHeading";

type StockFaqProps = {
  items: StockFaqItem[];
};

export function StockFaq({ items }: StockFaqProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
      <StockSectionHeading
        title="Frequently asked questions"
        description="Quick answers from the latest closing data on this page."
      />
      <FaqAccordion items={items} />
    </section>
  );
}
