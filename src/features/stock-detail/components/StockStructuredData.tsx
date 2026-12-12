import { absoluteUrl } from "@/utils/seo";
import { buildStockPageHref } from "../lib/stock-detail-links";
import type { StockFaqItem } from "../types";

type StockStructuredDataProps = {
  symbol: string;
  exchange: string;
  displayName: string;
  faq: StockFaqItem[];
};

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function StockStructuredData({ symbol, exchange, displayName, faq }: StockStructuredDataProps) {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: `${displayName} share price`, item: absoluteUrl(buildStockPageHref(symbol, exchange)) },
    ],
  };
  const faqPage = faq.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      {faqPage && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqPage) }} />
      )}
    </>
  );
}
