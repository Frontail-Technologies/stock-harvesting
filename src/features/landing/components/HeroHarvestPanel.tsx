"use client";

import { useCallback, useState } from "react";
import { HARVEST_EXAMPLE_ROWS } from "@/features/marketing-visuals";
import { cn } from "@/utils/cn";
import { HarvestField } from "./HarvestField";
import { NextScanCountdown } from "./NextScanCountdown";
import { LANDING_COVERAGE } from "../lib/market-coverage";

export function HeroHarvestPanel() {
  const [lit, setLit] = useState(0);
  const handleLit = useCallback((count: number) => setLit(count), []);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-landing-border bg-card shadow-2xl shadow-black/10">
      <div className="flex items-center justify-between border-b border-landing-border px-4 py-3 text-xs">
        <span className="font-mono tracking-[0.18em] text-muted-foreground uppercase">
          {LANDING_COVERAGE.stockCount} listed stocks
        </span>
        <span className="flex items-center gap-1.5 font-medium text-landing-accent-text">
          <span className="size-1.5 animate-pulse rounded-full bg-brand-gold" />
          Weekly scan
        </span>
      </div>

      <div className="relative aspect-[16/11] sm:aspect-[16/10]">
        <HarvestField
          className="absolute inset-0 p-3"
          onLitChange={handleLit}
        />

        <div
          className="absolute right-3 bottom-3 hidden w-52 rounded-xl border border-landing-border bg-popover/95 p-3 shadow-xl backdrop-blur-sm sm:block sm:w-60"
          aria-label="This week's list, example data"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-foreground">
              This week&rsquo;s list
            </span>
            <span className="font-mono text-[0.625rem] text-muted-foreground tabular-nums">
              {lit}/6
            </span>
          </div>
          <ul className="mt-2 flex flex-col gap-1">
            {HARVEST_EXAMPLE_ROWS.slice(0, 6).map((row, index) => (
              <li
                key={row.symbol}
                className={cn(
                  "flex items-center justify-between text-[0.6875rem] transition-all duration-500",
                  index < lit
                    ? "translate-y-0 opacity-100"
                    : "translate-y-1 opacity-0",
                )}
              >
                <span className="flex items-center gap-1.5 font-semibold text-foreground">
                  <span className="size-1.5 rounded-full bg-brand-gold" />
                  {row.symbol}
                </span>
                <span className="font-medium text-brand-green tabular-nums">
                  +{row.changePct.toFixed(2)}%
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[0.5625rem] font-medium tracking-wide text-muted-foreground/70 uppercase">
            Example data
          </p>
        </div>

        <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full border border-landing-border bg-popover/95 px-2.5 py-1 text-[0.6875rem] font-semibold text-foreground shadow-lg sm:hidden">
          <span className="size-1.5 rounded-full bg-brand-gold" />
          {lit} of 6 qualified
        </span>
      </div>

      <NextScanCountdown className="border-t border-landing-border px-4 py-3 text-xs" />
    </div>
  );
}
