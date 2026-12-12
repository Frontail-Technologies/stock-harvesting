"use client";

import { useId, useState, type ComponentType } from "react";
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
import { LandingSectionHeading } from "./LandingSectionHeading";
import { Reveal } from "./Reveal";

type Feature = {
  id: string;
  tab: string;
  icon: LucideIcon;
  title: string;
  burden: string;
  relief: string;
  access: "Free" | "Free account";
  Visual: ComponentType;
};

const FEATURES: Feature[] = [
  {
    id: "charts",
    tab: "Charts",
    icon: CandlestickChart,
    title: "Free charts for every stock",
    burden: "Instead of hunting for a clean chart,",
    relief: "open any stock in one search, daily to monthly.",
    access: "Free",
    Visual: function ChartsVisual() {
      return (
        <PlatformChartVisual compact className="shadow-2xl shadow-black/20" />
      );
    },
  },
  {
    id: "sectors",
    tab: "Sectors",
    icon: LayoutGrid,
    title: "Sector and index strength",
    burden: "Instead of checking sectors one by one,",
    relief: "see which ones are strongest at a glance.",
    access: "Free account",
    Visual: function SectorsVisual() {
      return (
        <PlatformWidgetsVisual
          count={4}
          className="sm:grid-cols-2 xl:grid-cols-2"
        />
      );
    },
  },
  {
    id: "standouts",
    tab: "Weekly standouts",
    icon: Star,
    title: "Weekly standouts",
    burden: "Instead of scanning thousands of stocks,",
    relief: "see the few showing unusual weekly strength.",
    access: "Free account",
    Visual: function StandoutsVisual() {
      return (
        <PlatformHarvestTableVisual
          rows={5}
          compact
          className="shadow-2xl shadow-black/20"
        />
      );
    },
  },
  {
    id: "backtest",
    tab: "Backtest",
    icon: BarChart3,
    title: "Backtest history",
    burden: "Instead of guessing how a setup behaved before,",
    relief: "see what happened in its past weeks.",
    access: "Free account",
    Visual: function BacktestVisual() {
      return (
        <PlatformBacktestVisual
          weeks={36}
          chartHeight={180}
          className="shadow-2xl shadow-black/20"
        />
      );
    },
  },
  {
    id: "alerts",
    tab: "Alerts",
    icon: BellRing,
    title: "Watchlists and price alerts",
    burden: "Instead of watching prices all day,",
    relief: "get alerted when a level is crossed.",
    access: "Free account",
    Visual: function AlertsVisual() {
      return <PlatformWatchlistVisual className="mx-auto max-w-xl" />;
    },
  },
  {
    id: "share",
    tab: "Share",
    icon: Share2,
    title: "Snapshots and share links",
    burden: "Instead of screenshots and cropping,",
    relief: "download or share the exact chart view.",
    access: "Free",
    Visual: function ShareVisual() {
      return <PlatformShareVisual />;
    },
  },
];

export function FeatureTabsSection() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const feature = FEATURES[active];

  return (
    <section
      id="features"
      className="landing-section relative"
      aria-labelledby="features-heading"
    >
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <LandingSectionHeading
          id="features-heading"
          eyebrow="Features"
          title={["What we take ", "off your plate", "."]}
        />

        <Reveal delay={0.1} className="mt-12">
          <div
            role="tablist"
            aria-label="Features"
            className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-2xl border border-landing-border bg-card p-1.5"
          >
            {FEATURES.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  onClick={() => setActive(index)}
                  className={cn(
                    "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-gold",
                    selected
                      ? "bg-brand-gold text-brand-charcoal"
                      : "text-landing-text-body hover:bg-landing-border hover:text-foreground",
                  )}
                >
                  <item.icon className="size-4" />
                  {item.tab}
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${feature.id}`}
            className="mt-12 grid items-center gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16"
          >
            <div
              key={`${feature.id}-text`}
              className="landing-tab-swap max-w-md"
            >
              <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-landing-accent-text uppercase">
                {feature.access}
              </span>
              <h3 className="landing-feature-title mt-3">{feature.title}</h3>
              <p className="mt-4 text-lg leading-relaxed">
                <span className="text-landing-text-muted">
                  {feature.burden}
                </span>{" "}
                <span className="text-landing-text-strong">
                  {feature.relief}
                </span>
              </p>
            </div>
            <div
              key={`${feature.id}-visual`}
              className="landing-tab-swap min-w-0"
            >
              <feature.Visual />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
