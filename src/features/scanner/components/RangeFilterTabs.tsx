"use client";

import { useMemo } from "react";
import { cn } from "@/utils/cn";
import type { AvailableHistoryRange } from "../lib/historical-range";
import { getVisibleHistoricalRangeFilters } from "../lib/historical-range";
import type { ScannerRangeFilter } from "../types";
import { ChartScaleControls } from "./ChartScaleControls";

type RangeFilterTabsProps = {
  value: ScannerRangeFilter;
  availableRange: AvailableHistoryRange | null;
  availableRangeLoading: boolean;
  onChange: (value: ScannerRangeFilter) => void;
  autoScale: boolean;
  percentageScale: boolean;
  showBacktestStats: boolean;
  scannerHighlightsVisible: boolean;
  analysisAvailable: boolean;
  onToggleAutoScale: () => void;
  onTogglePercentageScale: () => void;
  onToggleBacktestStats: () => void;
  onToggleScannerHighlights: () => void;
};

export function RangeFilterTabs({
  value,
  availableRange,
  availableRangeLoading,
  onChange,
  autoScale,
  percentageScale,
  showBacktestStats,
  scannerHighlightsVisible,
  analysisAvailable,
  onToggleAutoScale,
  onTogglePercentageScale,
  onToggleBacktestStats,
  onToggleScannerHighlights,
}: RangeFilterTabsProps) {
  const visibleFilters = useMemo(
    () => getVisibleHistoricalRangeFilters(availableRange),
    [availableRange]
  );
  const showLoadingState = availableRangeLoading && !availableRange;

  return (
    <>
      <div className="hidden h-9 shrink-0 rounded-t-[3px] border-t border-border/60 bg-background sm:block">
        <div className="flex items-center justify-between gap-3 px-2 py-1.5">
          <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
            {showLoadingState ? (
              <span className="h-6 shrink-0 rounded-sm bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                Loading ranges...
              </span>
            ) : (
              visibleFilters.map((filter) => {
                const active = value === filter;

                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => onChange(filter)}
                    className={cn(
                      "h-6 shrink-0 cursor-pointer rounded-sm px-2 text-xs font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary/60",
                      active
                        ? "bg-primary text-primary-foreground"
                        : "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {filter === "ALL" ? "MAX" : filter}
                  </button>
                );
              })
            )}
          </div>

          <ChartScaleControls
            autoScale={autoScale}
            percentageScale={percentageScale}
            showBacktestStats={showBacktestStats}
            scannerHighlightsVisible={scannerHighlightsVisible}
            analysisAvailable={analysisAvailable}
            onToggleAutoScale={onToggleAutoScale}
            onTogglePercentageScale={onTogglePercentageScale}
            onToggleBacktestStats={onToggleBacktestStats}
            onToggleScannerHighlights={onToggleScannerHighlights}
          />
        </div>
        <div className="h-0.5 bg-primary/40" />
      </div>
    </>
  );
}

