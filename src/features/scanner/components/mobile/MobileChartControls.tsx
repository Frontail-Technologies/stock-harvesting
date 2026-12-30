"use client";

import { SegmentedControl } from "@/components/ui/segmented-control";
import type { Stock } from "@/types/market";
import { cn } from "@/utils/cn";
import type { ScannerBacktestStats } from "../../api/scanner-api.types";
import {
  getVisibleHistoricalRangeFilters,
  type AvailableHistoryRange,
} from "../../lib/historical-range";
import {
  TIMEFRAMES,
  type ScannerChartType,
  type ScannerLookbackMultiplier,
  type ScannerRangeFilter,
  type Timeframe,
} from "../../types";
import { ScannerBacktestStatsContent } from "../ScannerBacktestStatsOverlay";
import { MobileChartToolsSheet } from "./MobileChartToolsSheet";
import { MobileSheet } from "./MobileSheet";

const QUICK_RANGES: ScannerRangeFilter[] = ["6M", "1Y", "3Y", "5Y", "ALL"];
const TIMEFRAME_OPTIONS = TIMEFRAMES.map((value) => ({ value, label: value }));

export type MobileChartControlsProps = {
  stock: Stock;
  signedIn: boolean;
  timeframe: Timeframe;
  onTimeframeChange: (timeframe: Timeframe) => void;
  rangeFilter: ScannerRangeFilter;
  availableRange: AvailableHistoryRange | null;
  onRangeFilterChange: (rangeFilter: ScannerRangeFilter) => void;
  chartType: ScannerChartType;
  onChartTypeChange: (chartType: ScannerChartType) => void;
  lookbackMultiplier: ScannerLookbackMultiplier;
  onLookbackMultiplierChange: (value: ScannerLookbackMultiplier) => void;
  autoScale: boolean;
  onToggleAutoScale: () => void;
  percentageScale: boolean;
  onTogglePercentageScale: () => void;
  showBacktestStats: boolean;
  onToggleBacktestStats: () => void;
  highlightsVisible: boolean;
  onToggleHighlights: () => void;
  crosshairActive: boolean;
  onToggleCrosshair: () => void;
  inHarvest: boolean | null;
  backtestStats: ScannerBacktestStats | null;
  toolsOpen: boolean;
  onToolsOpenChange: (open: boolean) => void;
  performanceOpen: boolean;
  onPerformanceOpenChange: (open: boolean) => void;
};

export function MobileChartControls(props: MobileChartControlsProps) {
  const {
    stock,
    signedIn,
    timeframe,
    onTimeframeChange,
    rangeFilter,
    availableRange,
    onRangeFilterChange,
    inHarvest,
    backtestStats,
    onToolsOpenChange,
    performanceOpen,
    onPerformanceOpenChange,
  } = props;
  const availableFilters = getVisibleHistoricalRangeFilters(availableRange);
  const quickRanges = availableFilters.filter(
    (filter) => QUICK_RANGES.includes(filter) || filter === rangeFilter,
  );
  const harvestLabel =
    inHarvest === null
      ? "Checking harvest"
      : inHarvest
        ? "In harvest"
        : "Not in harvest";

  return (
    <div className="bg-(--scanner-chart-bg) px-3 pt-1 pb-1.5 text-sm text-foreground">
      <div className="flex items-center gap-2">
        <SegmentedControl
          label="Candle size"
          value={timeframe}
          options={TIMEFRAME_OPTIONS}
          onValueChange={onTimeframeChange}
          className="shrink-0 rounded-[9px] p-0.5 [&>button]:h-8 [&>button]:px-2 [&>button]:text-[0.8125rem]"
        />
        <div
          role="group"
          aria-label="Time range"
          className="flex min-w-0 flex-1 gap-0.5"
        >
          {quickRanges.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={filter === rangeFilter}
              onClick={() => onRangeFilterChange(filter)}
              className={cn(
                "h-9 min-w-0 flex-1 rounded-[9px] text-[0.8125rem] font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring",
                filter === rangeFilter && "bg-muted",
              )}
            >
              {filter === "ALL" ? "MAX" : filter}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onToolsOpenChange(true)}
            className="h-9 min-w-0 flex-1 rounded-[9px] text-[0.8125rem] font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            More
          </button>
        </div>
      </div>

      <MobileSheet
        title={`${stock.symbol} performance`}
        open={performanceOpen}
        onOpenChange={onPerformanceOpenChange}
      >
        <p className="mb-3 flex items-center gap-2 rounded-[10px] bg-muted px-3.5 py-3 font-medium">
          {inHarvest && (
            <span aria-hidden className="size-2.5 rounded-full bg-primary" />
          )}
          {harvestLabel}
        </p>
        <ScannerBacktestStatsContent
          stats={backtestStats}
          className="gap-0 [&>div:has(span)]:py-2 [&>div:has(span)]:text-[0.9375rem]"
        />
      </MobileSheet>

      <MobileChartToolsSheet
        {...props}
        availableFilters={availableFilters}
        onOpenPerformance={() => {
          onToolsOpenChange(false);
          onPerformanceOpenChange(true);
        }}
      />
    </div>
  );
}
