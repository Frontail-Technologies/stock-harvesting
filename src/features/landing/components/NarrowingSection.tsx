import { UniverseToShortlistVisual } from "@/features/marketing-visuals";
import { Reveal } from "./Reveal";

export function NarrowingSection() {
  return (
    <section id="scanner-method" className="landing-section relative" aria-labelledby="narrowing-heading">
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-center">
          <div>
            <Reveal>
              <p className="landing-eyebrow">01 / How it narrows</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="narrowing-heading" className="landing-section-heading mt-4 text-balance">
                From 5,000+ stocks to <span className="landing-gradient-text">the few worth a look.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="landing-section-subheading mt-4">
                Every week the whole BSE universe goes through the same screening. Most stocks drop out. The ones that
                stand out land on a short list you can open straight on a chart, instead of hunting through thousands
                yourself.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <UniverseToShortlistVisual />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
