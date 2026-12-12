import { AboutPage } from "@/features/company";
import { PublicPageShell } from "@/features/landing/components";
import { buildPublicPageMetadata } from "@/features/legal";

export const metadata = buildPublicPageMetadata({
  title: "About Stock Harvesting",
  description:
    "Stock Harvesting is a research and chart-review workspace for BSE stocks: free charts, weekly screening results and backtest history in one place.",
  path: "/about",
});

export default function Page() {
  return (
    <PublicPageShell>
      <AboutPage />
    </PublicPageShell>
  );
}
