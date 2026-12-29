"use client";

import type { ReactNode } from "react";
import { ChartNoAxesCombined, List, Maximize, Moon, Sun, type LucideIcon } from "lucide-react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Switch } from "@/components/ui/switch";
import { ScannerPriceAlertMenu } from "@/features/price-alerts";
import { useTheme } from "@/features/theme";
import { cn } from "@/utils/cn";
import { useScannerUiStore } from "../../stores/scanner-ui-store";
import {
  SCANNER_CHART_TYPE_LABEL,
  SCANNER_CHART_TYPES,
  SCANNER_LOOKBACK_OPTIONS,
  type ScannerRangeFilter,
} from "../../types";
import { ChartDataThroughLabel } from "../ChartDataThroughLabel";
import { ChartRefreshButton } from "../ChartRefreshButton";
import { ChartSnapshotMenu } from "../ChartSnapshotMenu";
import { ShareMenu } from "../ShareMenu";
import type { MobileChartControlsProps } from "./MobileChartControls";
import { MobileSheet } from "./MobileSheet";

const TILE_CLASS =
  "flex h-17 w-full min-w-0 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[10px] border-0 bg-muted px-0.5 text-xs font-medium max-[379px]:text-[0.6875rem] whitespace-nowrap text-foreground shadow-none outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-5";
const CHOICE_CLASS =
  "h-11 min-w-0 cursor-pointer rounded-[10px] bg-muted px-1 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring";
const SELECTED_CLASS = "bg-foreground text-background";

function Tile({ icon: Icon, label, onClick }: { icon: LucideIcon; label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={TILE_CLASS}>
      <Icon />
      {label}
    </button>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="mt-5 mb-2 text-sm font-medium text-muted-foreground">{children}</h3>;
}

function SwitchRow({ label, checked, onToggle }: { label: string; checked: boolean; onToggle: () => void }) {
  return (
    <label className="flex min-h-12.5 cursor-pointer items-center justify-between gap-4 border-t border-border">
      {label}
      <Switch checked={checked} onCheckedChange={onToggle} aria-label={label} className="origin-right scale-125" />
    </label>
  );
}

type MobileChartToolsSheetProps = MobileChartControlsProps & {
  availableFilters: ScannerRangeFilter[];
  onOpenPerformance: () => void;
};

export function MobileChartToolsSheet({
  stock,
  signedIn,
  timeframe,
  rangeFilter,
  availableFilters,
  onRangeFilterChange,
  chartType,
  onChartTypeChange,
  lookbackMultiplier,
  onLookbackMultiplierChange,
  autoScale,
  onToggleAutoScale,
  percentageScale,
  onTogglePercentageScale,
  showBacktestStats,
  onToggleBacktestStats,
  highlightsVisible,
  onToggleHighlights,
  crosshairActive,
  onToggleCrosshair,
  toolsOpen,
  onToolsOpenChange,
  onOpenPerformance,
}: MobileChartToolsSheetProps) {
  const { theme, toggleTheme } = useTheme();
  const setWatchlistPanelOpen = useScannerUiStore((state) => state.setWatchlistPanelOpen);
  const setChartFocusMode = useScannerUiStore((state) => state.setChartFocusMode);
  const isDark = theme === "dark";

  const closeAnd = (run: () => void) => () => {
    onToolsOpenChange(false);
    run();
  };

  return (
    <MobileSheet title="Chart tools" open={toolsOpen} onOpenChange={onToolsOpenChange}>
      <div className="grid grid-cols-4 gap-1.5">
        {signedIn && (
          <ScannerPriceAlertMenu
            key={`${stock.exchange}:${stock.symbol}`}
            stock={stock}
            label="Alert"
            className={TILE_CLASS}
          />
        )}
        <ChartSnapshotMenu stock={stock} label="Snapshot" className={TILE_CLASS} />
        <ShareMenu stock={stock} label="Share" className={TILE_CLASS} />
        {signedIn && (
          <>
            <ChartRefreshButton symbol={stock.symbol} exchange={stock.exchange} className={TILE_CLASS} />
            <Tile icon={ChartNoAxesCombined} label="Performance" onClick={onOpenPerformance} />
            <Tile icon={List} label="Watchlists" onClick={closeAnd(() => setWatchlistPanelOpen(true))} />
          </>
        )}
        <Tile icon={Maximize} label="Full screen" onClick={closeAnd(() => setChartFocusMode(true))} />
        <Tile icon={isDark ? Sun : Moon} label={isDark ? "Light mode" : "Dark mode"} onClick={toggleTheme} />
      </div>
      <div className="mt-2.5 text-[0.8125rem] text-muted-foreground">
        <ChartDataThroughLabel symbol={stock.symbol} exchange={stock.exchange} timeframe={timeframe} />
      </div>

      <SectionTitle>Chart type</SectionTitle>
      <div role="group" aria-label="Chart type" className="grid grid-cols-2 gap-1.5">
        {SCANNER_CHART_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            aria-pressed={type === chartType}
            onClick={() => onChartTypeChange(type)}
            className={cn(CHOICE_CLASS, type === chartType && SELECTED_CLASS)}
          >
            {SCANNER_CHART_TYPE_LABEL[type]}
          </button>
        ))}
      </div>

      {signedIn && (
        <>
          <SectionTitle>Harvest lookback</SectionTitle>
          <SegmentedControl
            label="Harvest lookback"
            value={lookbackMultiplier}
            options={SCANNER_LOOKBACK_OPTIONS}
            onValueChange={onLookbackMultiplierChange}
          />
        </>
      )}

      <SectionTitle>Time range</SectionTitle>
      <div role="group" aria-label="All time ranges" className="mb-4 grid grid-cols-6 gap-1.5">
        {availableFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={filter === rangeFilter}
            onClick={() => onRangeFilterChange(filter)}
            className={cn(CHOICE_CLASS, filter === rangeFilter && SELECTED_CLASS)}
          >
            {filter === "ALL" ? "MAX" : filter}
          </button>
        ))}
      </div>

      {signedIn && (
        <SwitchRow label="Show harvest periods" checked={highlightsVisible} onToggle={onToggleHighlights} />
      )}
      <SwitchRow label="Price scale in %" checked={percentageScale} onToggle={onTogglePercentageScale} />
      <SwitchRow label="Auto-fit price scale" checked={autoScale} onToggle={onToggleAutoScale} />
      <SwitchRow label="Crosshair" checked={crosshairActive} onToggle={onToggleCrosshair} />
      {signedIn && (
        <SwitchRow
          label="Performance on snapshots"
          checked={showBacktestStats}
          onToggle={onToggleBacktestStats}
        />
      )}
    </MobileSheet>
  );
}
