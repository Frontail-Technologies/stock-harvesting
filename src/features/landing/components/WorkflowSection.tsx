"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  PlatformChartVisual,
  PlatformHarvestTableVisual,
  PlatformSegmentVisual,
  PlatformWatchlistVisual,
} from "@/features/marketing-visuals";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";

const STEPS: Array<{
  label: string;
  title: string;
  text: string;
  visual: ComponentType<{ className?: string }>;
}> = [
  {
    label: "Pick",
    title: "Pick a segment",
    text: "Start from BSE 500, a sector, an index, or the whole exchange. The same weekly screening runs on whatever you choose.",
    visual: PlatformSegmentVisual,
  },
  {
    label: "Screen",
    title: "See this week's list",
    text: "After every weekly close the segment is screened and the few stocks that qualified come out as a short list.",
    visual: function ScreenStepVisual({ className }: { className?: string }) {
      return (
        <PlatformHarvestTableVisual rows={4} compact className={className} />
      );
    },
  },
  {
    label: "Review",
    title: "Review on the chart",
    text: "Open any result on a clean chart with the gold highlight on the qualifying weeks and its backtest beside it.",
    visual: function ReviewStepVisual({ className }: { className?: string }) {
      return <PlatformChartVisual compact className={className} />;
    },
  },
  {
    label: "Track",
    title: "Track what matters",
    text: "Add it to a watchlist, set a price alert, or share the exact chart view with someone else.",
    visual: PlatformWatchlistVisual,
  },
];

export function WorkflowSection() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.step);
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const element of stepRefs.current) {
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  const progress = ((active + 1) / STEPS.length) * 100;

  return (
    <section
      id="workflow"
      className="landing-section relative"
      aria-labelledby="workflow-heading"
    >
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <Reveal>
          <p className="landing-eyebrow">03 / How it works</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="workflow-heading"
            className="landing-section-heading mt-4 max-w-2xl text-balance"
          >
            From a segment to a chart,{" "}
            <span className="landing-gradient-text">in four steps.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:mt-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="relative">
            <div
              className="absolute top-0 bottom-0 left-[6px] hidden w-px bg-border lg:block"
              aria-hidden="true"
            />
            <div
              className="absolute top-0 left-[6px] hidden w-px bg-brand-gold transition-[height] duration-500 ease-out motion-reduce:transition-none lg:block"
              style={{ height: `${progress}%` }}
              aria-hidden="true"
            />
            <ol className="flex flex-col gap-14 lg:gap-0">
              {STEPS.map((step, index) => {
                const isActive = index === active;
                return (
                  <li
                    key={step.label}
                    ref={(element) => {
                      stepRefs.current[index] = element;
                    }}
                    data-step={index}
                    className="flex flex-col gap-6 lg:min-h-[70vh] lg:justify-center lg:pl-12"
                  >
                    <div className="relative flex flex-col gap-3">
                      <span
                        className={cn(
                          "absolute top-1 -left-12 hidden size-3.5 transition-all duration-300 motion-reduce:transition-none lg:block",
                          isActive
                            ? "bg-brand-gold shadow-[0_0_14px_var(--brand-gold)]"
                            : "border border-brand-gold/60 bg-background",
                        )}
                        aria-hidden="true"
                      />
                      <p className="font-mono text-xs tracking-[0.22em] text-landing-accent-text uppercase">
                        {String(index + 1).padStart(2, "0")} / {step.label}
                      </p>
                      <h3
                        className={cn(
                          "text-2xl font-semibold transition-colors duration-300 lg:text-3xl",
                          isActive
                            ? "text-foreground"
                            : "lg:text-foreground/35",
                        )}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={cn(
                          "max-w-md text-base leading-relaxed transition-colors duration-300",
                          isActive
                            ? "text-muted-foreground"
                            : "text-muted-foreground lg:text-muted-foreground/50",
                        )}
                      >
                        {step.text}
                      </p>
                    </div>
                    <step.visual className="lg:hidden" />
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="relative hidden lg:block">
            <div className="sticky top-[calc(50vh-17rem)] h-[34rem]">
              {STEPS.map((step, index) => (
                <div
                  key={step.label}
                  aria-hidden={index !== active}
                  className={cn(
                    "absolute inset-0 flex items-center transition-all duration-500 ease-out motion-reduce:transition-none",
                    index === active
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-4 opacity-0",
                  )}
                >
                  <step.visual className="w-full" />
                </div>
              ))}
              <div
                className="absolute -bottom-8 left-0 flex gap-2"
                aria-hidden="true"
              >
                {STEPS.map((step, index) => (
                  <span
                    key={step.label}
                    className={cn(
                      "h-1 w-8 transition-colors duration-300",
                      index <= active ? "bg-brand-gold" : "bg-border",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
