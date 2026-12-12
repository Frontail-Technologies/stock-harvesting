import { FaqAccordion } from "./FaqAccordion";
import { LandingSectionHeading } from "./LandingSectionHeading";
import { Reveal } from "./Reveal";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="landing-section landing-band relative overflow-hidden border-y border-landing-border"
      aria-labelledby="faq-heading"
    >
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <LandingSectionHeading
          id="faq-heading"
          eyebrow="04 / FAQ"
          title={["Questions ", "before you start", "?"]}
        />

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl md:mt-12">
          <FaqAccordion />
        </Reveal>
      </div>
    </section>
  );
}
