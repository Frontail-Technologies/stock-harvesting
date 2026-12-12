import { FaqAccordion } from "./FaqAccordion";
import { Reveal } from "./Reveal";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="landing-section relative overflow-hidden border-t border-landing-border"
      aria-labelledby="faq-heading"
    >
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <div className="text-center">
          <Reveal className="text-center">
            <p className="landing-eyebrow">04 / FAQ</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="faq-heading" className="landing-section-heading mx-auto mt-4 max-w-xl text-center text-balance">
              Questions before you start?
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl md:mt-12">
          <FaqAccordion />
        </Reveal>
      </div>
    </section>
  );
}
