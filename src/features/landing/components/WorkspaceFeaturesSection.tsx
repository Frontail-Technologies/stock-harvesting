import type { ComponentType } from "react";
import {
  MiniAlertVisual,
  MiniBacktestVisual,
  MiniChartVisual,
  MiniSectorsVisual,
  MiniShareVisual,
  MiniShortlistVisual,
} from "@/features/marketing-visuals";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

const FEATURES: Array<{ title: string; text: string; visual: ComponentType; free?: boolean }> = [
  {
    title: "Free charts",
    text: "Daily, weekly and monthly candles for every BSE stock, with drawing tools. No account needed.",
    visual: MiniChartVisual,
    free: true,
  },
  {
    title: "Weekly Harvest results",
    text: "A short list of the stocks that qualified this week, refreshed after every weekly close.",
    visual: MiniShortlistVisual,
  },
  {
    title: "Backtest history",
    text: "See how the screening would have behaved on a stock's own past data before you spend time on it.",
    visual: MiniBacktestVisual,
  },
  {
    title: "Segments and sectors",
    text: "Compare BSE indices, sectors and industries side by side and jump into any stock's chart.",
    visual: MiniSectorsVisual,
  },
  {
    title: "Watchlists and alerts",
    text: "Track the stocks you follow and get a browser alert when a price level is reached.",
    visual: MiniAlertVisual,
  },
  {
    title: "Snapshot and share",
    text: "Download a clean image of a chart, or share a link that opens the same stock and view.",
    visual: MiniShareVisual,
    free: true,
  },
];

export function WorkspaceFeaturesSection() {
  return (
    <section id="workspace" className="landing-section relative" aria-labelledby="workspace-heading">
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <Reveal>
          <p className="landing-eyebrow">02 / The workspace</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 id="workspace-heading" className="landing-section-heading mt-4 max-w-2xl text-balance">
            Everything for a stock review, <span className="landing-gradient-text">in one place.</span>
          </h2>
        </Reveal>

        <Stagger className="mt-10 grid gap-px overflow-hidden rounded-[3px] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <StaggerItem key={feature.title} className="flex flex-col gap-4 bg-background p-5 sm:p-6">
              <feature.visual />
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
                {feature.free && (
                  <span className="font-mono text-[0.65rem] tracking-[0.18em] text-landing-accent-text uppercase">Free</span>
                )}
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
