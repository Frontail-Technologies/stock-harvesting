import type { MetadataRoute } from "next";
import { buildFeaturePageHref, FEATURE_PAGES } from "@/features/feature-pages";
import { buildStockPageHref, fetchPublicIndexableStocks } from "@/features/stock-detail";
import { absoluteUrl } from "@/utils/seo";

export const dynamic = "force-dynamic";

const STATIC_PAGES: Array<{ path: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/features", changeFrequency: "monthly", priority: 0.8 },
  ...FEATURE_PAGES.map((feature) => ({
    path: buildFeaturePageHref(feature.slug),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  })),
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.4 },
  { path: "/disclaimer", changeFrequency: "yearly", priority: 0.3 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stocks = await fetchPublicIndexableStocks();

  return [
    ...STATIC_PAGES.map((page) => ({
      url: absoluteUrl(page.path),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...stocks.map((stock) => ({
      url: absoluteUrl(buildStockPageHref(stock.symbol, stock.exchange)),
      lastModified: stock.lastModified ?? undefined,
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
  ];
}
