import { Reveal, Stagger, StaggerItem } from "./Reveal";

const STEPS = [
  {
    label: "Pick",
    title: "Pick a segment",
    text: "Start from BSE 500, a sector, an index, or the whole exchange.",
  },
  {
    label: "Screen",
    title: "See this week's list",
    text: "Every week the screening runs on the full segment and returns the stocks that qualified.",
  },
  {
    label: "Review",
    title: "Review on the chart",
    text: "Open any result on a clean chart with the gold highlight and its backtest beside it.",
  },
  {
    label: "Track",
    title: "Track what matters",
    text: "Add it to a watchlist, set a price alert, or share the exact chart view.",
  },
];

export function WorkflowSection() {
  return (
    <section id="workflow" className="landing-section relative" aria-labelledby="workflow-heading">
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <Reveal>
          <p className="landing-eyebrow">03 / How it works</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 id="workflow-heading" className="landing-section-heading mt-4 max-w-2xl text-balance">
            From a segment to a chart, <span className="landing-gradient-text">in four steps.</span>
          </h2>
        </Reveal>

        <div className="relative mt-12">
          <div className="absolute top-[7px] right-0 left-0 hidden h-px bg-border lg:block" aria-hidden="true" />
          <div
            className="absolute top-[7px] left-0 hidden h-px w-1/2 bg-linear-to-r from-brand-gold to-brand-gold/0 lg:block"
            aria-hidden="true"
          />
          <Stagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step, index) => (
              <StaggerItem key={step.label} className="relative flex flex-col gap-3">
                <span
                  className={`relative size-3.5 ${index === 0 ? "bg-brand-gold shadow-[0_0_14px_var(--brand-gold)]" : "border border-brand-gold/70 bg-background"}`}
                  aria-hidden="true"
                />
                <p className="mt-3 font-mono text-xs tracking-[0.22em] text-landing-accent-text uppercase">
                  {String(index + 1).padStart(2, "0")} / {step.label}
                </p>
                <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
