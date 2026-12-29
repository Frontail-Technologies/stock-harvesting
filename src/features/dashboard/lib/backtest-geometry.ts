import type { WeeklyStrongBacktestStackedPoint } from "@/features/weekly-strong-backtest";

export type BacktestLayer = { sector: string; path: string };

export function collectSectors(points: WeeklyStrongBacktestStackedPoint[]): string[] {
  const sectors = new Set<string>();
  for (const point of points) {
    for (const { sector } of point.sectors) sectors.add(sector);
  }
  return [...sectors].sort((a, b) => a.localeCompare(b));
}

export function buildBacktestLayers(input: {
  points: WeeklyStrongBacktestStackedPoint[];
  sectors: string[];
  selectedSector: string | null;
  scaleMax: number;
  width: number;
  height: number;
}): BacktestLayer[] {
  const { points, sectors, selectedSector, scaleMax, width, height } = input;
  if (points.length === 0 || width <= 0 || scaleMax <= 0) return [];

  const stackOrder = selectedSector
    ? [selectedSector, ...sectors.filter((sector) => sector !== selectedSector)]
    : sectors;
  const slotWidth = width / points.length;
  const gap = slotWidth > 3 ? Math.min(slotWidth * 0.2, 2) : slotWidth * 0.12;
  const barWidth = slotWidth - gap;
  const stackTops = points.map(() => 0);

  return stackOrder.map((sector) => {
    let path = "";
    points.forEach((point, index) => {
      const count = point.sectors.find((entry) => entry.sector === sector)?.count ?? 0;
      if (count <= 0) return;
      const bottom = height - (stackTops[index] / scaleMax) * height;
      stackTops[index] += count;
      const top = height - (stackTops[index] / scaleMax) * height;
      const left = index * slotWidth;
      path += `M${left.toFixed(2)} ${bottom.toFixed(2)}V${top.toFixed(2)}h${barWidth.toFixed(2)}V${bottom.toFixed(2)}z`;
    });
    return { sector, path };
  });
}

export type BacktestAxisLabel = { key: string; label: string; leftPct: number };

export function buildTimeAxisLabels(
  points: WeeklyStrongBacktestStackedPoint[],
  maxLabels: number,
): BacktestAxisLabel[] {
  const spansYears = points.length > 60;
  const labels: BacktestAxisLabel[] = [];
  let previousPeriod = "";

  points.forEach((point, index) => {
    const period = point.weekEnding.slice(0, spansYears ? 4 : 7);
    if (period !== previousPeriod && previousPeriod !== "") {
      labels.push({
        key: period,
        label: spansYears
          ? period
          : new Date(`${point.weekEnding}T00:00:00Z`).toLocaleDateString("en-IN", {
              month: "short",
              year: "2-digit",
              timeZone: "UTC",
            }),
        leftPct: (index / points.length) * 100,
      });
    }
    previousPeriod = period;
  });

  const step = Math.max(1, Math.ceil(labels.length / maxLabels));
  return labels.filter((entry, index) => index % step === 0 && entry.leftPct < 94);
}
