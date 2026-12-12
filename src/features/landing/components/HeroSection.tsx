import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroShowcase } from "./HeroShowcase";
import { LandingOpenWorkspaceLink } from "./LandingOpenWorkspaceLink";
import { LandingTitleText } from "./LandingSectionHeading";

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

      <div className="landing-container relative z-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <p className="landing-hero-eyebrow landing-reveal">
            Stock research for Indian investors
          </p>

          <h1
            id="hero-headline"
            className="landing-hero-title landing-reveal mt-5 text-balance"
            style={{ "--landing-reveal-delay": "0.06s" } as CSSProperties}
          >
            <LandingTitleText
              title={["Thousands of stocks. ", "We do the sorting", "."]}
              underline
            />
          </h1>

          <p
            className="landing-reveal mt-6 max-w-2xl text-base leading-relaxed text-landing-text-secondary md:text-lg"
            style={{ "--landing-reveal-delay": "0.12s" } as CSSProperties}
          >
            Charts, sector strength, weekly standouts, backtests and alerts. The
            research work is done for you, so you only review what matters.
          </p>

          <div
            className="landing-reveal mt-8 flex flex-wrap items-center justify-center gap-3"
            style={{ "--landing-reveal-delay": "0.18s" } as CSSProperties}
          >
            <Link
              href="/charts"
              className="landing-btn-primary landing-btn-lg inline-flex items-center gap-2"
            >
              Open free charts
              <ArrowRight className="size-4" />
            </Link>
            <LandingOpenWorkspaceLink className="landing-btn-ghost landing-btn-lg inline-flex items-center" />
          </div>
        </div>

        <div
          className="landing-reveal"
          style={{ "--landing-reveal-delay": "0.24s" } as CSSProperties}
        >
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
