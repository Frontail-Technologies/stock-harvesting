import type { CSSProperties } from "react";
import { LandingTitleText } from "./LandingSectionHeading";
import { HeroHarvestPanel } from "./HeroHarvestPanel";
import { HeroStockSearch } from "./HeroStockSearch";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="landing-section relative overflow-hidden"
      aria-labelledby="hero-headline"
    >
      <div className="absolute inset-0 landing-hero-bg" aria-hidden="true" />
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div>
          <p className="landing-hero-eyebrow landing-reveal">
            Indian stocks · every Friday
          </p>

          <h1
            id="hero-headline"
            className="landing-hero-title landing-reveal mt-4 text-balance"
            style={{ "--landing-reveal-delay": "0.06s" } as CSSProperties}
          >
            <LandingTitleText
              title={["Thousands of stocks. ", "One short list", " a week."]}
              underline
            />
          </h1>

          <p
            className="landing-reveal mt-6 max-w-lg text-base leading-relaxed text-landing-text-secondary md:text-lg"
            style={{ "--landing-reveal-delay": "0.12s" } as CSSProperties}
          >
            We scan the market after every Friday close. You review the few that
            qualify, on a free chart.
          </p>

          <div
            className="landing-reveal mt-8"
            style={{ "--landing-reveal-delay": "0.18s" } as CSSProperties}
          >
            <HeroStockSearch />
          </div>

          <p
            className="landing-reveal mt-8 font-mono text-[0.6875rem] tracking-[0.16em] text-landing-text-secondary uppercase"
            style={{ "--landing-reveal-delay": "0.22s" } as CSSProperties}
          >
            Free charts · No card · Research, not advice
          </p>
        </div>

        <div
          className="landing-reveal"
          style={{ "--landing-reveal-delay": "0.2s" } as CSSProperties}
        >
          <HeroHarvestPanel />
        </div>
      </div>
    </section>
  );
}
