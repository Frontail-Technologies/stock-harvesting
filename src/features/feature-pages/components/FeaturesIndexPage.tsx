import { FinalCtaSection } from "@/features/landing/components";
import { HarvestField } from "@/features/landing/components/HarvestField";
import { LandingTitleText } from "@/features/landing/components/LandingSectionHeading";
import { FeatureCards } from "./FeatureCards";

export function FeaturesIndexPage() {
  return (
    <div className="flex flex-col">
      <section
        className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24"
        aria-labelledby="features-heading"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        >
          <HarvestField className="absolute inset-0" columns={90} rows={24} />
        </div>
        <div className="landing-container relative">
          <span className="feature-pill">Features</span>
          <h1
            id="features-heading"
            className="landing-hero-title mt-5 max-w-3xl text-balance"
          >
            <LandingTitleText
              title={["Everything we ", "do for you", "."]}
              underline
            />
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-landing-text-secondary sm:text-lg">
            Six ways Stock Harvesting takes the research work off your plate,
            from free charts to weekly standouts and alerts.
          </p>

          <FeatureCards className="mt-14" />
          <p className="mt-4 font-mono text-[0.6875rem] tracking-[0.08em] text-landing-text-muted">
            Example data
          </p>
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
}
