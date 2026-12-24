import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaqAccordion } from "./FaqAccordion";
import { LandingSectionHeading } from "./LandingSectionHeading";
import { Reveal } from "./Reveal";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="landing-section relative"
      aria-labelledby="faq-heading"
    >
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <LandingSectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title={["Questions ", "before you start", "?"]}
            lead="Short answers about the data, what's free and what we don't do."
            align="left"
          />
          <Reveal delay={0.15} className="mt-8">
            <Link
              href="/contact"
              className="landing-btn-primary landing-btn-lg inline-flex items-center gap-2"
            >
              Contact us
              <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <FaqAccordion />
        </Reveal>
      </div>
    </section>
  );
}
