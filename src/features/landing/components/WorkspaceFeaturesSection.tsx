import { BarChart3, BellRing, CandlestickChart, LayoutGrid, Share2, Star, type LucideIcon } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

const FEATURES: Array<{ title: string; text: string; icon: LucideIcon; free?: boolean }> = [
  {
    title: "Free charts",
    text: "Daily, weekly and monthly candles for every BSE stock, with drawing tools. No account needed.",
    icon: CandlestickChart,
    free: true,
  },
  {
    title: "Weekly Harvest results",
    text: "A short list of the stocks that qualified this week, refreshed after every weekly close.",
    icon: Star,
  },
  {
    title: "Backtest history",
    text: "Hit ratio, total return, drawdown and more, from the screening applied to a stock's own past data.",
    icon: BarChart3,
  },
  {
    title: "Segments and sectors",
    text: "Index, sector, industry and stock widgets for any segment, ranked by 55-day change.",
    icon: LayoutGrid,
  },
  {
    title: "Watchlists and alerts",
    text: "Track the stocks you follow and get a browser alert when a price level is crossed.",
    icon: BellRing,
  },
  {
    title: "Snapshot and share",
    text: "Download a clean image of a chart, or share a link that opens the same stock and view.",
    icon: Share2,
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

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <StaggerItem key={feature.title} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6">
              <span className="flex size-10 items-center justify-center rounded-lg bg-brand-gold/15 text-landing-accent-text">
                <feature.icon className="size-5" />
              </span>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
                {feature.free && (
                  <span className="rounded-full bg-brand-gold/15 px-2 py-0.5 text-[0.65rem] font-semibold text-landing-accent-text">
                    Free
                  </span>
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
