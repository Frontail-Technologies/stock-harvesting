import { AdPlacement, AdsenseScript } from "@/features/adsense";
import {
  Navbar,
  HeroSection,
  WorkspaceFeaturesSection,
  WorkflowSection,
  NoiseVsListSection,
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
        <WorkflowSection />
        <AdPlacement placementKey="landing_primary" variant="landing" />
        <WorkspaceFeaturesSection />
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
