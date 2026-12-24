import {
  PlatformBacktestVisual,
  PlatformChartVisual,
  PlatformHarvestTableVisual,
  PlatformSegmentVisual,
  PlatformShareVisual,
  PlatformWatchlistVisual,
  PlatformWeeklyChangesVisual,
  PlatformWidgetsVisual,
  UpdatesStackVisual,
} from "@/features/marketing-visuals";
import type { FeatureVisualKey } from "../lib/feature-pages";

const SHADOW = "shadow-2xl shadow-black/15";

function renderVisual(visual: FeatureVisualKey) {
  switch (visual) {
    case "chart":
      return <PlatformChartVisual className={SHADOW} />;
    case "chart-compact":
      return <PlatformChartVisual compact className={SHADOW} />;
    case "widgets":
      return (
        <PlatformWidgetsVisual count={2} className="w-full sm:grid-cols-2" />
      );
    case "standouts":
      return <PlatformHarvestTableVisual rows={5} compact className={SHADOW} />;
    case "backtest":
      return (
        <PlatformBacktestVisual
          weeks={36}
          chartHeight={180}
          className={SHADOW}
        />
      );
    case "weekly-changes":
      return <PlatformWeeklyChangesVisual className={SHADOW} />;
    case "watchlist":
      return <PlatformWatchlistVisual className="mx-auto max-w-xl" />;
    case "updates":
      return <UpdatesStackVisual className="mx-auto max-w-md" />;
    case "segment":
      return <PlatformSegmentVisual className="mx-auto max-w-xl" />;
    case "share":
      return <PlatformShareVisual />;
  }
}

export function FeatureVisual({ visual }: { visual: FeatureVisualKey }) {
  return renderVisual(visual);
}

export function FeatureVisualPreview({ visual }: { visual: FeatureVisualKey }) {
  return (
    <div className="flex h-full w-full items-start justify-start overflow-hidden p-5 sm:p-6">
      <div className="w-[135%] max-w-none shrink-0 [zoom:0.72]">
        {renderVisual(visual)}
      </div>
    </div>
  );
}
