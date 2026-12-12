import type { CSSProperties } from "react";
import { Fragment } from "react";
import Link from "next/link";
import { HeroWorldMap } from "./HeroWorldMap";
import { HeroWorldMapMobile } from "./HeroWorldMapMobile";
import { LandingOpenWorkspaceLink } from "./LandingOpenWorkspaceLink";

const TRUST_POINTS = ["5,000+ BSE stocks", "Updated every trading day", "Free charts, no card", "Research tool, not advice"];

export function HeroSection() {
  return (
    <section id="hero" className="landing-section relative overflow-hidden" aria-labelledby="hero-headline">
      <div className="absolute inset-0 landing-hero-bg" aria-hidden="true" />
      <div className="absolute inset-0 landing-hero-dot-grid" aria-hidden="true" />
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative z-10 flex flex-col items-center text-center">
        <p className="landing-hero-eyebrow landing-reveal">Weekly stock screening · BSE</p>

        <h1
          id="hero-headline"
          className="landing-hero-title landing-reveal mt-4 max-w-4xl text-balance"
          style={{ "--landing-reveal-delay": "0.06s" } as CSSProperties}
        >
          Thousands of BSE stocks. <span className="landing-gradient-text">One short list a week.</span>
        </h1>

        <p
          className="landing-reveal mt-5 max-w-2xl text-base leading-relaxed text-landing-text-secondary md:text-lg"
          style={{ "--landing-reveal-delay": "0.12s" } as CSSProperties}
        >
          Stock Harvesting screens 5,000+ BSE stocks every week, highlights the ones worth a closer look, and opens
          each of them on a clean chart with its backtest history.
        </p>

        <div
          className="landing-reveal mt-8 flex flex-wrap items-center justify-center gap-3"
          style={{ "--landing-reveal-delay": "0.15s" } as CSSProperties}
        >
          <LandingOpenWorkspaceLink id="hero-cta-primary" />
          <Link
            href="#workflow"
            id="hero-cta-secondary"
            className="landing-btn-ghost landing-btn-lg inline-flex items-center gap-2"
          >
            See how it works
          </Link>
        </div>

        <ul
          className="landing-reveal mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          style={{ "--landing-reveal-delay": "0.18s" } as CSSProperties}
        >
          {TRUST_POINTS.map((point, index) => (
            <Fragment key={point}>
              {index > 0 && <li aria-hidden="true" className="size-1 bg-brand-gold" />}
              <li className="font-mono text-[0.7rem] tracking-[0.16em] text-landing-text-secondary uppercase">{point}</li>
            </Fragment>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-10 flex flex-col items-center px-6 md:mt-12 md:px-10">
        <div className="landing-hero-map-wrap relative mx-auto w-full sm:w-11/12 md:w-3/4">
          <div className="landing-hero-visual-glow" aria-hidden="true" />
          <HeroWorldMap />
          <HeroWorldMapMobile />
        </div>
      </div>
    </section>
  );
}
