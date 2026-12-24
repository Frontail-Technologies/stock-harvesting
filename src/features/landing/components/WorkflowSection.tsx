import type { ReactNode } from "react";
import {
  PlatformSegmentVisual,
  PlatformWatchlistVisual,
  UpdatesStackVisual,
} from "@/features/marketing-visuals";
import { LandingSectionHeading } from "./LandingSectionHeading";
import { Stagger, StaggerItem } from "./Reveal";

const STEPS: Array<{ title: string; text: string; art: ReactNode }> = [
  {
    title: "Search a stock or pick a segment",
    text: "One stock, an index, a sector, or the whole market.",
    art: <PlatformSegmentVisual />,
  },
  {
    title: "We keep it up to date",
    text: "Prices every trading day. Sector strength, standouts and backtests every week.",
    art: <UpdatesStackVisual />,
  },
  {
    title: "You review and get alerted",
    text: "Open anything on a chart, and get a ping when a price level is crossed.",
    art: <PlatformWatchlistVisual />,
  },
];

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="landing-section landing-tint relative"
      aria-labelledby="workflow-heading"
    >
      <div className="landing-container relative">
        <LandingSectionHeading
          id="workflow-heading"
          eyebrow="How it works"
          title={["Three steps, ", "no busywork", "."]}
        />

        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <StaggerItem
              key={step.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-landing-border bg-card"
            >
              <div className="landing-feature-stage landing-card-stage h-64 rounded-none p-5 [mask-image:linear-gradient(to_bottom,black_80%,transparent)]">
                <ArtFrame>{step.art}</ArtFrame>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-6">
                <span className="font-mono text-xs tracking-[0.18em] text-landing-accent-text uppercase">
                  Step {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="landing-feature-title landing-feature-item-title">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-landing-text-secondary">
                  {step.text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function ArtFrame({ children }: { children: ReactNode }) {
  return <div className="landing-card-art w-[150%] max-w-none">{children}</div>;
}
