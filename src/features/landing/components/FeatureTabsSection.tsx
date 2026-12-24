"use client";

import { useEffect, useId, useState, type ComponentType } from "react";
import {
  BarChart3,
  ChevronDown,
  ChevronRight,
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
        <PlatformWidgetsVisual count={2} className="w-full sm:grid-cols-2" />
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

const ADVANCE_MS = 7000;

export function FeatureTabsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const baseId = useId();
  const feature = FEATURES[active];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    const timer = window.setInterval(
      () => setActive((index) => (index + 1) % FEATURES.length),
      ADVANCE_MS,
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="features"
      className="landing-section relative"
      aria-labelledby="features-heading"
    >
      <div className="landing-container relative">
        <LandingSectionHeading
          id="features-heading"
          eyebrow="Features"
          title={["What we take ", "off your plate", "."]}
        />

        <div className="mt-10 flex flex-col gap-2 lg:hidden">
          {FEATURES.map((item, index) => {
            const open = index === active;
            return (
              <div
                key={item.id}
                className={cn(
                  "overflow-hidden rounded-xl border transition-colors",
                  open ? "border-landing-border bg-card" : "border-transparent",
                )}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => {
                    setActive(index);
                    setPaused(true);
                  }}
                  className="flex w-full cursor-pointer items-center gap-3 px-4 py-3.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                >
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full",
                      open
                        ? "bg-brand-gold text-brand-charcoal"
                        : "bg-muted text-landing-text-muted",
                    )}
                  >
                    <item.icon className="size-4" />
                  </span>
                  <span className="landing-feature-title landing-feature-item-title flex-1">
                    {item.title}
                  </span>
                  {item.access === "Free" && (
                    <span className="rounded-full bg-brand-gold/15 px-2 py-0.5 text-[0.625rem] font-semibold text-landing-accent-text">
                      Free
                    </span>
                  )}
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "size-4 shrink-0 text-landing-text-muted transition-transform duration-300",
                      open && "rotate-180 text-foreground",
                    )}
                  />
                </button>
                {open && (
                  <div className="landing-tab-swap px-4 pb-4">
                    <p className="pl-11 text-sm leading-relaxed text-landing-text-secondary">
                      {item.burden} {item.relief}
                    </p>
                    <div className="landing-feature-stage landing-card-stage mt-4 h-48 p-3">
                      <div className="landing-mobile-art w-[180%] max-w-none">
                        <item.Visual />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <Reveal
          delay={0.1}
          className="mt-16 hidden items-center gap-12 lg:grid lg:grid-cols-[0.85fr_1.15fr] xl:gap-16"
        >
          <div
            role="tablist"
            aria-label="Features"
            aria-orientation="vertical"
            className="flex flex-col gap-1.5"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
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
                  onClick={() => {
                    setActive(index);
                    setPaused(true);
                  }}
                  className={cn(
                    "relative flex w-full cursor-pointer flex-col gap-1 overflow-hidden rounded-xl border px-5 py-4 text-left transition-[background-color,border-color,box-shadow] outline-none focus-visible:ring-2 focus-visible:ring-brand-gold",
                    selected
                      ? "border-landing-border bg-card"
                      : "border-transparent hover:bg-card/70",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-brand-gold transition-opacity",
                      selected ? "opacity-100" : "opacity-0",
                    )}
                  />
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full transition-colors",
                        selected
                          ? "bg-brand-gold text-brand-charcoal"
                          : "bg-muted text-landing-text-muted",
                      )}
                    >
                      <item.icon className="size-4" />
                    </span>
                    <span className="landing-feature-title landing-feature-item-title">
                      {item.title}
                    </span>
                    <span className="ml-auto flex items-center gap-2">
                      {item.access === "Free" && (
                        <span className="rounded-full bg-brand-gold/15 px-2 py-0.5 text-[0.625rem] font-semibold text-landing-accent-text">
                          Free
                        </span>
                      )}
                      <ChevronRight
                        aria-hidden="true"
                        className={cn(
                          "size-4 shrink-0 transition-transform duration-300",
                          selected
                            ? "translate-x-0.5 text-foreground"
                            : "text-landing-text-muted",
                        )}
                      />
                    </span>
                  </span>
                  <span
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                      selected
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <span className="overflow-hidden">
                      <span className="block pt-1 pl-11 text-sm leading-relaxed text-landing-text-strong">
                        {item.burden} {item.relief}
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${feature.id}`}
            className="landing-feature-stage min-h-[30rem]"
          >
            <div key={feature.id} className="landing-tab-swap w-full">
              <feature.Visual />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
