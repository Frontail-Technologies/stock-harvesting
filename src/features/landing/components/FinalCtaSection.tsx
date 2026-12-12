import Link from "next/link";
import { Check } from "lucide-react";
import { WeeklyListStackVisual } from "@/features/marketing-visuals";
import { LandingOpenWorkspaceLink } from "./LandingOpenWorkspaceLink";
import { Reveal } from "./Reveal";
import { LANDING_COVERAGE } from "../lib/market-coverage";

const CTA_POINTS = [
  `${LANDING_COVERAGE.stockCount} Indian stocks`,
  "Free charts, no card",
  "New list every Friday",
];

export function FinalCtaSection() {
  return (
    <section
      id="cta"
      className="landing-section relative"
      aria-labelledby="cta-heading"
    >
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <Reveal className="relative overflow-hidden rounded-2xl border border-brand-gold/30 bg-card">
          <div
            className="pointer-events-none absolute -top-32 -left-24 size-[28rem] rounded-full bg-brand-gold/15 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="landing-hero-dot-grid pointer-events-none absolute inset-0 opacity-60"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
            <div className="px-6 pt-10 sm:px-10 lg:py-16 lg:pr-0 lg:pl-14">
              <p className="landing-eyebrow">Start now</p>
              <h2
                id="cta-heading"
                className="landing-section-heading mt-4 text-balance"
              >
                This week&rsquo;s list is{" "}
                <span className="landing-mark">already out</span>.
              </h2>
              <p className="mt-4 max-w-md text-base text-landing-text-secondary">
                Open any stock on the chart, free. Sign up when you want the
                weekly list.
              </p>

              <ul className="mt-6 flex flex-col gap-2.5">
                {CTA_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-sm text-foreground"
                  >
                    <span className="flex size-5 items-center justify-center rounded-full bg-brand-gold/20 text-landing-accent-text">
                      <Check className="size-3" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <LandingOpenWorkspaceLink />
                <Link
                  href="/login"
                  className="landing-btn-ghost landing-btn-lg inline-flex items-center"
                >
                  Create free account
                </Link>
              </div>
            </div>

            <div className="flex justify-center px-6 pt-6 pb-14 sm:px-10 lg:py-16 lg:pr-14 lg:pl-0">
              <WeeklyListStackVisual className="w-full max-w-md" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
