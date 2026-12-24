import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HarvestField } from "./HarvestField";
import { HeroNotesStack, HeroShowcase } from "./HeroShowcase";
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
      <div
        className="pointer-events-none absolute inset-0 opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent_85%)] md:hidden"
        aria-hidden="true"
      >
        <HarvestField className="absolute inset-0" columns={32} rows={56} />
      </div>

      <div className="landing-container relative z-10">
        <div className="flex max-w-4xl flex-col items-start text-left md:mx-auto md:items-center md:text-center">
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
            className="landing-reveal mt-8 grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-start sm:gap-3 md:justify-center"
            style={{ "--landing-reveal-delay": "0.18s" } as CSSProperties}
          >
            <Link
              href="/charts"
              className="landing-btn-primary landing-btn-lg landing-hero-btn inline-flex items-center justify-center gap-2"
            >
              Open free charts
              <ArrowRight className="hidden size-4 sm:block" />
            </Link>
            <LandingOpenWorkspaceLink className="landing-btn-ghost landing-btn-lg landing-hero-btn inline-flex items-center justify-center" />
          </div>
          <HeroNotesStack className="landing-reveal mt-8 md:hidden" />
        </div>

        <div
          className="landing-reveal hidden md:block"
          style={{ "--landing-reveal-delay": "0.24s" } as CSSProperties}
        >
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
