import type { MetadataRoute } from "next";
import { buildStockPageHref, fetchPublicIndexableStocks } from "@/features/stock-detail";
import { absoluteUrl } from "@/utils/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stocks = await fetchPublicIndexableStocks();

  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...stocks.map((stock) => ({
      url: absoluteUrl(buildStockPageHref(stock.symbol, stock.exchange)),
      lastModified: stock.lastModified ?? undefined,
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
  ];
}
