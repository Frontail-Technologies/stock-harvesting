import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlatformWidgetsVisual } from "@/features/marketing-visuals";
import { LANDING_COVERAGE } from "../lib/market-coverage";
import { LandingOpenWorkspaceLink } from "./LandingOpenWorkspaceLink";
import { Reveal } from "./Reveal";

export function FinalCtaSection() {
  return (
    <section
      id="cta"
      className="landing-section relative"
      aria-labelledby="cta-heading"
    >
      <div className="landing-container relative">
        <Reveal className="relative overflow-hidden rounded-3xl bg-brand-gold px-6 pt-14 text-brand-charcoal sm:px-12 md:pt-20">
          <div
            className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgb(20_20_20/0.22)_1px,transparent_1px)] [background-size:14px_14px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
            <h2 id="cta-heading" className="landing-hero-title text-balance"
              style={{ color: "var(--brand-charcoal)" }}>
              Let the market{" "}
              <span className="underline decoration-brand-charcoal/40 decoration-dashed decoration-[0.08em] underline-offset-[0.18em]">
                come to you
              </span>
              .
            </h2>
            <p className="mt-5 max-w-lg text-base font-medium text-brand-charcoal/75 md:text-lg">
              {LANDING_COVERAGE.stockCount} Indian stocks, sorted and kept up to
              date. Start with a free chart.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/charts"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-brand-charcoal px-6 text-sm font-bold text-brand-gold transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-brand-charcoal focus-visible:ring-offset-2 focus-visible:ring-offset-brand-gold focus-visible:outline-none"
              >
                Open free charts
                <ArrowRight className="size-4" />
              </Link>
              <LandingOpenWorkspaceLink className="inline-flex h-12 items-center rounded-lg border-2 border-brand-charcoal/80 px-6 text-sm font-bold text-brand-charcoal transition-colors hover:bg-brand-charcoal/10 focus-visible:ring-2 focus-visible:ring-brand-charcoal focus-visible:outline-none" />
            </div>
          </div>

          <div
            className="relative mx-auto mt-12 max-w-4xl translate-y-6 md:mt-16"
            aria-hidden="true"
          >
            <div className="dark rounded-t-2xl border border-b-0 border-black/20 bg-[#11140f] p-4 shadow-2xl">
              <PlatformWidgetsVisual
                count={4}
                className="sm:grid-cols-2 lg:grid-cols-4"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
