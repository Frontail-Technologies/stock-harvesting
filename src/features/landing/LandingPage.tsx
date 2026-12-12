import { AdPlacement, AdsenseScript } from "@/features/adsense";
import {
  Navbar,
  HeroSection,
  DashboardSection,
  WorkspaceFeaturesSection,
  WorkflowSection,
  MarketCoverageSection,
  FaqSection,
  FinalCtaSection,
  Footer,
} from "./components";
import { SmoothScroll } from "./components/SmoothScroll";

export function LandingPage() {
  return (
    <div className="landing-root">
      <SmoothScroll />
      <Navbar />
      <AdsenseScript placementKeys={["landing_primary", "landing_secondary"]} />
      <main>
        <HeroSection />
        <DashboardSection />
        <WorkspaceFeaturesSection />
        <AdPlacement placementKey="landing_primary" variant="landing" />
        <WorkflowSection />
        <MarketCoverageSection />
        <AdPlacement placementKey="landing_secondary" variant="landing" />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
