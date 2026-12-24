"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { BarChart3, BellRing, LayoutGrid } from "lucide-react";
import {
  HARVEST_EXAMPLE_ROWS,
  PlatformChartVisual,
} from "@/features/marketing-visuals";
import { cn } from "@/utils/cn";

function sparklinePath(seed: number) {
  const points = Array.from({ length: 12 }, (_, i) => {
    const trend = i * 2.2;
    const wave =
      Math.sin(i * 1.3 + seed) * 4 + Math.cos(i * 0.7 + seed * 2) * 2;
    return [i * 6, 30 - trend - wave] as const;
  });
  return points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
}

const SCENES = [
  {
    rows: [
      { index: 0, move: 14.6 },
      { index: 1, move: 12.3 },
      { index: 2, move: 10.8 },
    ],
    alert: "NORTHWIND crossed ₹1,300",
    sector: "IT leads this week",
    backtest: {
      symbol: "SAHYADRI",
      weeks: 16,
      bars: [38, 62, 30, 74, 48, 86, 56, 92, 44, 70],
    },
  },
  {
    rows: [
      { index: 3, move: 16.2 },
      { index: 4, move: 11.9 },
      { index: 5, move: 10.4 },
    ],
    alert: "VEDANTSTL crossed ₹840",
    sector: "Metals moved up to 2nd",
    backtest: {
      symbol: "INDUSPWR",
      weeks: 22,
      bars: [52, 34, 70, 44, 80, 60, 38, 74, 90, 58],
    },
  },
  {
    rows: [
      { index: 2, move: 13.7 },
      { index: 5, move: 12.1 },
      { index: 0, move: 10.6 },
    ],
    alert: "KONKANPH fell below ₹1,120",
    sector: "Pharma strongest today",
    backtest: {
      symbol: "DECCANBIO",
      weeks: 12,
      bars: [30, 58, 46, 66, 40, 72, 84, 50, 64, 88],
    },
  },
] as const;

const SCENE_MS = 4500;

function NoteCard({
  icon: Icon,
  title,
  detail,
  className,
  delay,
}: {
  icon: typeof BellRing;
  title: string;
  detail: string;
  className: string;
  delay: number;
}) {
  return (
    <div
      className={cn(
        "landing-float-note absolute flex items-center gap-3 rounded-2xl border border-landing-border bg-card px-4 py-3 shadow-[0_16px_40px_rgb(0_0_0_/0.08)]",
        className,
      )}
      style={{ "--landing-note-delay": `${delay}s` } as CSSProperties}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-gold/15 text-landing-accent-text">
        <Icon className="size-4" />
      </span>
      <span className="whitespace-nowrap">
        <span className="block text-[0.8125rem] font-semibold text-foreground">
          {title}
        </span>
        <span
          key={detail}
          className="landing-tab-swap block font-mono text-[0.6875rem] text-muted-foreground"
        >
          {detail}
        </span>
      </span>
    </div>
  );
}

export function AuthShowcase({ className }: { className?: string }) {
  const [sceneIndex, setSceneIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setSceneIndex((index) => (index + 1) % SCENES.length),
      SCENE_MS,
    );
    return () => window.clearInterval(timer);
  }, []);

  const scene = SCENES[sceneIndex];
  const rows = scene.rows
    .map(({ index, move }) => ({ ...HARVEST_EXAMPLE_ROWS[index], move }))
    .sort((a, b) => b.move - a.move);

  return (
    <div
      className={cn(
        "relative mx-auto h-[26rem] w-full max-w-[34rem]",
        className,
      )}
    >
      <div
        className="landing-float-note absolute top-0 left-0 w-[18.5rem]"
        style={{ "--landing-note-delay": "0.1s" } as CSSProperties}
      >
        <div className="w-[40rem] [zoom:0.4625]">
          <PlatformChartVisual
            compact
            className="shadow-[0_24px_60px_rgb(0_0_0_/0.12)]"
          />
        </div>
      </div>

      <div className="absolute top-[10rem] left-0 z-10 w-[18.5rem] overflow-hidden rounded-2xl border border-landing-border bg-card shadow-[0_24px_60px_rgb(0_0_0_/0.1)]">
        <div className="flex items-center justify-between border-b border-landing-border px-4 py-3">
          <span className="font-mono text-[0.625rem] font-semibold tracking-[0.14em] text-landing-text-muted uppercase">
            Weekly standouts
          </span>
          <span className="rounded-full bg-brand-gold/15 px-2 py-0.5 text-[0.625rem] font-semibold text-landing-accent-text">
            Example data
          </span>
        </div>
        <div className="flex items-center justify-between px-4 pt-2.5 font-mono text-[0.5625rem] tracking-[0.12em] text-landing-text-muted uppercase">
          <span>Stock</span>
          <span>1W price move</span>
        </div>
        <ul className="flex flex-col px-1.5 pt-1 pb-1.5">
          {rows.map((row, index) => (
            <li
              key={`${sceneIndex}-${row.symbol}`}
              style={{ animationDelay: `${index * 90}ms` }}
              className={cn(
                "landing-tab-swap flex items-center gap-3 rounded-xl px-2.5 py-2.5",
                index === 0 && "bg-muted/70",
              )}
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[0.8125rem] font-semibold text-foreground">
                  {row.symbol}
                </span>
                <span className="block truncate text-[0.6875rem] text-muted-foreground">
                  {row.name}
                </span>
              </span>
              <svg
                viewBox="0 0 66 36"
                className="h-7 w-14 shrink-0"
                aria-hidden="true"
              >
                <path
                  d={sparklinePath(sceneIndex * 3 + index + 1)}
                  fill="none"
                  stroke="var(--brand-green)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="w-14 text-right font-mono text-[0.75rem] font-semibold text-brand-green tabular-nums">
                +{row.move.toFixed(1)}%
              </span>
            </li>
          ))}
        </ul>
      </div>

      <NoteCard
        icon={BellRing}
        title="Price alert"
        detail={scene.alert}
        className="top-5 right-0 z-20"
        delay={0.4}
      />

      <div
        className="landing-float-note absolute right-0 bottom-0 z-10 w-[14rem] rounded-2xl border border-landing-border bg-card p-4 shadow-[0_24px_60px_rgb(0_0_0_/0.1)]"
        style={{ "--landing-note-delay": "0.8s" } as CSSProperties}
      >
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-brand-gold/15 text-landing-accent-text">
            <BarChart3 className="size-3.5" />
          </span>
          <span className="text-[0.8125rem] font-semibold text-foreground">
            Backtest ready
          </span>
          <span
            key={scene.backtest.symbol}
            className="landing-tab-swap ml-auto font-mono text-[0.625rem] text-muted-foreground"
          >
            {scene.backtest.symbol}
          </span>
        </div>
        <div className="mt-3 flex h-12 items-end gap-1.5" aria-hidden="true">
          {scene.backtest.bars.map((height, index) => (
            <span
              key={index}
              className={cn(
                "flex-1 rounded-t-sm transition-[height] duration-700 ease-out motion-reduce:transition-none",
                index % 3 === 1 ? "bg-brand-gold" : "bg-muted",
              )}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <p className="mt-2 font-mono text-[0.625rem] text-muted-foreground">
          {scene.backtest.weeks} past weeks reviewed
        </p>
      </div>

      <NoteCard
        icon={LayoutGrid}
        title="Sector strength updated"
        detail={scene.sector}
        className="top-[9.5rem] right-0 z-20"
        delay={1.2}
      />
    </div>
  );
}
