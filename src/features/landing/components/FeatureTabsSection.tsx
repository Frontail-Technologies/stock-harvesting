"use client";

import { useId, useState, type ComponentType } from "react";
import Link from "next/link";
import {
  BarChart3,
  ArrowRight,
  ChevronDown,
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
  href: string;
  tab: string;
  icon: LucideIcon;
  title: string;
  burden: string;
  relief: string;
  Visual: ComponentType;
};

const FEATURES: Feature[] = [
  {
    id: "charts",
    href: "/features/charts",
    tab: "Charts",
    icon: CandlestickChart,
    title: "Free charts for every stock",
    burden: "Instead of hunting for a clean chart,",
    relief: "open any stock in one search, daily to monthly.",
    Visual: function ChartsVisual() {
      return (
        <PlatformChartVisual compact className="shadow-2xl shadow-black/20" />
      );
    },
  },
  {
    id: "sectors",
    href: "/features/sector-strength",
    tab: "Sectors",
    icon: LayoutGrid,
    title: "Sector and index strength",
    burden: "Instead of checking sectors one by one,",
    relief: "see which ones are strongest at a glance.",
    Visual: function SectorsVisual() {
      return (
        <PlatformWidgetsVisual count={2} className="w-full sm:grid-cols-2" />
      );
    },
  },
  {
    id: "standouts",
    href: "/features/weekly-standouts",
    tab: "Weekly standouts",
    icon: Star,
    title: "Weekly standouts",
    burden: "Instead of scanning thousands of stocks,",
    relief: "see the few showing unusual weekly strength.",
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
    href: "/features/backtest",
    tab: "Backtest",
    icon: BarChart3,
    title: "Backtest history",
    burden: "Instead of guessing how a setup behaved before,",
    relief: "see what happened in its past weeks.",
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
    href: "/features/alerts",
    tab: "Alerts",
    icon: BellRing,
    title: "Watchlists and price alerts",
    burden: "Instead of watching prices all day,",
    relief: "get alerted when a level is crossed.",
    Visual: function AlertsVisual() {
      return <PlatformWatchlistVisual className="mx-auto max-w-xl" />;
    },
  },
  {
    id: "share",
    href: "/features/snapshots",
    tab: "Share",
    icon: Share2,
    title: "Snapshots and share links",
    burden: "Instead of screenshots and cropping,",
    relief: "download or share the exact chart view.",
    Visual: function ShareVisual() {
      return <PlatformShareVisual />;
    },
  },
];

export function FeatureTabsSection() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState<number | null>(0);
  const baseId = useId();
  const feature = FEATURES[active];

  function selectTab(index: number) {
    if (index === active) {
      setExpanded((value) => !value);
      return;
    }
    setActive(index);
    setExpanded(true);
  }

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
            const open = index === mobileOpen;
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
                  onClick={() => setMobileOpen(open ? null : index)}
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
                    <Link
                      href={item.href}
                      className="mt-3 inline-flex items-center gap-1 pl-11 text-sm font-semibold text-foreground"
                    >
                      Learn more
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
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
          >
            {FEATURES.map((item, index) => {
              const selected = index === active;
              const showText = selected && expanded;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  aria-expanded={showText}
                  onClick={() => selectTab(index)}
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
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "ml-auto size-4 shrink-0 transition-transform duration-300",
                        showText
                          ? "rotate-180 text-foreground"
                          : "text-landing-text-muted",
                      )}
                    />
                  </span>
                  <span
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                      showText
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
          <Link
            href={feature.href}
            className="group -mt-8 inline-flex w-fit items-center gap-1 justify-self-end text-sm font-semibold text-foreground lg:col-start-2"
          >
            Learn more about {feature.title.toLowerCase()}
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
