import { FeaturesIndexPage } from "@/features/feature-pages";
import { Footer, Navbar } from "@/features/landing/components";
import { buildPublicPageMetadata } from "@/features/legal";
import { PUBLIC_NAV_LINKS } from "@/features/landing/lib/public-nav-links";

export const metadata = buildPublicPageMetadata({
  title: "Features: Charts, Sector Strength, Weekly Standouts and Alerts",
  description:
    "Free charts, sector and index strength, weekly standouts, backtest history, watchlists, price alerts and share links for Indian stocks.",
  path: "/features",
});

export default function FeaturesRoute() {
  return (
    <div className="landing-root flex min-h-dvh flex-col text-foreground">
      <Navbar links={PUBLIC_NAV_LINKS} sticky />
      <main className="flex-1">
        <FeaturesIndexPage />
      </main>
      <Footer />
    </div>
  );
}
