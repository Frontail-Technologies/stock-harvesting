import { AdPlacement, AdsenseScript } from "@/features/adsense";
import {
  Navbar,
  HeroSection,
  NoiseVsListSection,
  FeatureTabsSection,
  WorkflowSection,
  FreeVsAccountSection,
  MarketsSection,
  ResearchNotTipsSection,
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
        <NoiseVsListSection />
        <FeatureTabsSection />
        <AdPlacement placementKey="landing_primary" variant="landing" />
        <WorkflowSection />
        <FreeVsAccountSection />
        <MarketsSection />
        <AdPlacement placementKey="landing_secondary" variant="landing" />
        <ResearchNotTipsSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
