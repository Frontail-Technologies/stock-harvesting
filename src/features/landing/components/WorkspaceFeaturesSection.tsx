import type { ReactNode } from "react";
import {
  BarChart3,
  BellRing,
  CandlestickChart,
  LayoutGrid,
  Share2,
  Star,
  type LucideIcon,
} from "lucide-react";
import {
  PlatformBacktestVisual,
  PlatformChartVisual,
  PlatformHarvestTableVisual,
  PlatformShareVisual,
  PlatformWatchlistVisual,
  PlatformWidgetsVisual,
} from "@/features/marketing-visuals";
import { cn } from "@/utils/cn";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

type Feature = {
  title: string;
  text: string;
  icon: LucideIcon;
  free?: boolean;
  wide?: boolean;
  visual: ReactNode;
};

const FEATURES: Feature[] = [
  {
    title: "Free charts",
    text: "Daily, weekly and monthly candles for every BSE stock, with drawing tools. No account needed.",
    icon: CandlestickChart,
    free: true,
    wide: true,
    visual: <PlatformChartVisual compact className="shadow-none" />,
  },
  {
    title: "Weekly Harvest results",
    text: "A short list of the stocks that qualified this week, refreshed after every weekly close.",
    icon: Star,
    visual: <PlatformHarvestTableVisual rows={5} compact />,
  },
  {
    title: "Segments and sectors",
    text: "Index, sector, industry and stock widgets for any segment, ranked by 55-day change.",
    icon: LayoutGrid,
    visual: <PlatformWidgetsVisual count={1} />,
  },
  {
    title: "Backtest history",
    text: "How many stocks qualified in every past week, grouped by sector, plus hit ratio and returns on each chart.",
    icon: BarChart3,
    wide: true,
    visual: <PlatformBacktestVisual weeks={40} chartHeight={110} />,
  },
  {
    title: "Watchlists and alerts",
    text: "Track the stocks you follow and get a browser alert when a price level is crossed.",
    icon: BellRing,
    visual: <PlatformWatchlistVisual />,
  },
  {
    title: "Snapshot and share",
    text: "Download a clean image of a chart, or share a link that opens the same stock and view.",
    icon: Share2,
    free: true,
    wide: true,
    visual: <PlatformShareVisual />,
  },
];

export function WorkspaceFeaturesSection() {
  return (
    <section
      id="workspace"
      className="landing-section relative"
      aria-labelledby="workspace-heading"
    >
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <Reveal>
          <p className="landing-eyebrow">02 / The workspace</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="workspace-heading"
            className="landing-section-heading mt-4 max-w-2xl text-balance"
          >
            Everything for a stock review,{" "}
            <span className="landing-gradient-text">in one place.</span>
          </h2>
        </Reveal>

        <Stagger className="mt-10 grid gap-4 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <StaggerItem
              key={feature.title}
              className={cn(
                "flex flex-col overflow-hidden rounded-xl border border-border bg-card",
                feature.wide && "lg:col-span-2",
              )}
            >
              <div className="relative h-72 overflow-hidden border-b border-border bg-muted/40 px-5 pt-5 [mask-image:linear-gradient(to_bottom,black_78%,transparent)]">
                {feature.visual}
              </div>
              <div className="flex flex-col gap-2 p-6">
                <div className="flex items-center gap-2.5">
                  <feature.icon className="size-4.5 text-landing-accent-text" />
                  <h3 className="text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  {feature.free && (
                    <span className="rounded-full bg-brand-gold/15 px-2 py-0.5 text-[0.65rem] font-semibold text-landing-accent-text">
                      Free
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
