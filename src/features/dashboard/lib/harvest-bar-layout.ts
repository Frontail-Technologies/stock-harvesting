import type { DashboardItem } from "@/types/dashboard";

const OUTLIER_RATIO = 2.5;
const OUTLIER_CAP_RATIO = 1.25;
const MAX_NEGATIVE_SHARE = 0.6;

export type HarvestBarLayout = {
  item: DashboardItem;
  startPct: number;
  widthPct: number;
  zeroPct: number;
  isCut: boolean;
};

export type HarvestBarLayoutResult = {
  rows: HarvestBarLayout[];
  cutLabel: string | null;
};

export function buildHarvestBarLayout(
  items: DashboardItem[],
  visibleCount: number,
): HarvestBarLayoutResult {
  const visibleItems = items.slice(0, visibleCount);
  if (visibleItems.length === 0) return { rows: [], cutLabel: null };

  const [largest, secondLargest = 0] = items.map((item) => item.value).sort((a, b) => b - a);
  const hasOutlier = secondLargest > 0 && largest > secondLargest * OUTLIER_RATIO;
  const positiveMax = Math.max(hasOutlier ? secondLargest * OUTLIER_CAP_RATIO : largest, 0);
  const negativeMax = Math.max(0, ...visibleItems.map((item) => -item.value));
  const span = Math.max(positiveMax + negativeMax, negativeMax / MAX_NEGATIVE_SHARE) || 1;
  const zeroPct = (negativeMax / span) * 100;

  const rows = visibleItems.map((item) => {
    const isCut = hasOutlier && item.value > positiveMax;
    const widthPct = (Math.min(Math.abs(item.value), item.value >= 0 ? positiveMax : negativeMax) / span) * 100;
    return {
      item,
      widthPct,
      startPct: item.value >= 0 ? zeroPct : zeroPct - widthPct,
      zeroPct,
      isCut,
    };
  });

  return { rows, cutLabel: rows.find((row) => row.isCut)?.item.label ?? null };
}
