import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FinalCtaSection } from "@/features/landing/components";
import { HarvestField } from "@/features/landing/components/HarvestField";
import { LandingTitleText } from "@/features/landing/components/LandingSectionHeading";
import { buildFeaturePageHref, FEATURE_PAGES } from "../lib/feature-pages";
import { FeatureVisual } from "./FeatureVisual";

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

          <ul className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {FEATURE_PAGES.map((feature) => (
              <li key={feature.slug} className="min-w-0">
                <Link
                  href={buildFeaturePageHref(feature.slug)}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-landing-border bg-card transition-colors hover:border-brand-gold focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:outline-none"
                >
                  <div className="landing-feature-stage landing-card-stage h-56 rounded-none p-5 [mask-image:linear-gradient(to_bottom,black_75%,transparent)]">
                    <div className="landing-card-art w-[150%] max-w-none">
                      <FeatureVisual visual={feature.heroVisual} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-6">
                    <span className="flex items-center gap-2">
                      <feature.icon
                        className="size-4 text-landing-accent-text"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-landing-text-muted uppercase">
                        {feature.access === "Free" ? "Free" : "Free account"}
                      </span>
                    </span>
                    <h2 className="landing-feature-title landing-feature-item-title">
                      {feature.name}
                    </h2>
                    <p className="flex-1 text-sm leading-relaxed text-landing-text-secondary">
                      {feature.summary}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-foreground">
                      Learn more
                      <ArrowRight
                        className="size-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-[0.6875rem] tracking-[0.08em] text-landing-text-muted">
            Example data
          </p>
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
}
