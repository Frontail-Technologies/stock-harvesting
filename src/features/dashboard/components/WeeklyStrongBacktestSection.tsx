"use client";

import { useCallback, useMemo, useState } from "react";
import { Info } from "lucide-react";
import { Select } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useCollectionWeeklyStrongStocks } from "@/features/market-collections";
import { useIsDesktopViewport } from "@/features/scanner/hooks/use-is-desktop-viewport";
import type { ScannerLookbackMultiplier } from "@/features/scanner/types";
import {
  useWeeklyStrongBacktestStacked,
  type WeeklyStrongBacktestStackedPoint,
} from "@/features/weekly-strong-backtest";
import { cn } from "@/utils/cn";
import { collectSectors } from "../lib/backtest-geometry";
import { harvestBarColorForLabel } from "../lib/dashboard-widget-colors";
import { formatMediumDate } from "../lib/format-as-of-date";
import { openChartInNewTab } from "../lib/open-chart-in-new-tab";
import { BacktestChart } from "./BacktestChart";
import { BacktestWeekStocks } from "./BacktestWeekStocks";

const PERIOD_OPTIONS = [
  { value: "1y", weeks: 52, label: "1Y" },
  { value: "3y", weeks: 156, label: "3Y" },
  { value: "all", weeks: Infinity, label: "All" },
] as const;
type PeriodValue = (typeof PERIOD_OPTIONS)[number]["value"];

const TOP_SECTOR_COUNT = 4;
const SOFT_BUTTON_CLASS =
  "min-h-11 cursor-pointer rounded-[10px] bg-muted px-4 text-[0.9375rem] font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

function SectorSwatch({ sector }: { sector: string }) {
  return (
    <span
      aria-hidden
      className="size-2.5 shrink-0 rounded-[3px]"
      style={{ backgroundColor: harvestBarColorForLabel(sector) }}
    />
  );
}

function describeChange(
  current: WeeklyStrongBacktestStackedPoint,
  previous?: WeeklyStrongBacktestStackedPoint,
) {
  if (!previous) return "First week in this history.";
  const difference = current.total - previous.total;
  if (difference === 0) return "Same as the week before.";
  return `${Math.abs(difference)} ${difference > 0 ? "more" : "fewer"} than the week before.`;
}

function pickTopSectors(
  point: WeeklyStrongBacktestStackedPoint,
  pinnedSector: string | null,
) {
  const ranked = [...point.sectors].sort(
    (a, b) => b.count - a.count || a.sector.localeCompare(b.sector),
  );
  const top = ranked.slice(0, TOP_SECTOR_COUNT);
  const pinned = pinnedSector
    ? ranked.find((entry) => entry.sector === pinnedSector)
    : undefined;
  if (pinned && !top.includes(pinned))
    top.splice(TOP_SECTOR_COUNT - 1, 1, pinned);
  return top;
}

export function WeeklyStrongBacktestSection({
  code,
  canonicalWeekEnding,
  lookback,
}: {
  code: string;
  canonicalWeekEnding?: string | null;
  lookback: ScannerLookbackMultiplier;
}) {
  const { points, generated, isLoading, isError, membershipNote } =
    useWeeklyStrongBacktestStacked({ code });
  const { items: currentItems } = useCollectionWeeklyStrongStocks({
    code,
    lookback,
  });

  const [period, setPeriod] = useState<PeriodValue>("all");
  const [pickedWeek, setPickedWeek] = useState<string | null>(null);
  const [preview, setPreview] = useState<{
    index: number;
    sector: string | null;
  } | null>(null);
  const [sectorChoice, setSectorChoice] = useState<string | null>(null);
  const [isWeekOpen, setIsWeekOpen] = useState(false);

  const visiblePoints = useMemo(() => {
    const weeks =
      PERIOD_OPTIONS.find((option) => option.value === period)?.weeks ??
      Infinity;
    return Number.isFinite(weeks) ? points.slice(-weeks) : points;
  }, [points, period]);
  const sectors = useMemo(() => collectSectors(visiblePoints), [visiblePoints]);
  const selectedSector =
    sectorChoice && sectors.includes(sectorChoice) ? sectorChoice : null;
  const currentSymbols = useMemo(
    () =>
      new Set(currentItems.map((item) => `${item.exchange}:${item.symbol}`)),
    [currentItems],
  );
  const isDesktop = useIsDesktopViewport(768);
  const chipRows = useMemo(() => {
    if (isDesktop) return [sectors];
    const half = Math.ceil(sectors.length / 2);
    return [sectors.slice(0, half), sectors.slice(half)];
  }, [isDesktop, sectors]);
  const weekOptions = useMemo(
    () =>
      [...visiblePoints].reverse().map((point) => ({
        value: point.weekEnding,
        label: formatMediumDate(point.weekEnding),
      })),
    [visiblePoints],
  );

  const findWeek = (weekEnding: string | null | undefined) =>
    weekEnding
      ? visiblePoints.findIndex((point) => point.weekEnding === weekEnding)
      : -1;
  const pickedPosition = findWeek(pickedWeek);
  const canonicalPosition = findWeek(canonicalWeekEnding);
  const pickedIndex =
    pickedPosition >= 0
      ? pickedPosition
      : canonicalPosition >= 0
        ? canonicalPosition
        : visiblePoints.length - 1;
  const activeIndex =
    preview && preview.index < visiblePoints.length
      ? preview.index
      : pickedIndex;
  const pickedPoint = visiblePoints[pickedIndex];
  const activePoint = visiblePoints[activeIndex];

  const pickedCount = selectedSector
    ? (pickedPoint?.sectors.find((entry) => entry.sector === selectedSector)
        ?.count ?? 0)
    : (pickedPoint?.total ?? 0);
  const seeStocksLabel =
    pickedCount === 1 ? "See this 1 stock" : `See these ${pickedCount} stocks`;

  const pickIndex = (index: number) =>
    setPickedWeek(visiblePoints[index]?.weekEnding ?? null);
  const openIndex = (index: number) => {
    pickIndex(index);
    setIsWeekOpen(true);
  };
  const handlePreview = useCallback(
    (index: number | null, sector: string | null) => {
      setPreview((current) => {
        if (index === null) return null;
        return current?.index === index && current.sector === sector
          ? current
          : { index, sector };
      });
    },
    [],
  );

  const statusMessage = isError
    ? "Couldn't load backtest history."
    : !isLoading && (!generated || points.length === 0)
      ? "Backtest history has not been generated yet."
      : null;

  const countBlock = activePoint && (
    <>
      <div className="font-medium max-lg:order-2 max-lg:text-right">
        Week of {formatMediumDate(activePoint.weekEnding)}
      </div>
      <div className="flex items-baseline gap-2.5 tabular-nums md:mt-1.5">
        <span className="text-[2.25rem] leading-none font-semibold tracking-tighter md:text-[3.75rem]">
          {activePoint.total}
        </span>
        <span className="text-[1.0625rem] text-muted-foreground">
          {activePoint.total === 1 ? "stock" : "stocks"}
        </span>
      </div>
    </>
  );

  return (
    <section
      aria-label="Harvest backtest"
      className="rounded-[18px] bg-card px-4 pt-4 pb-4 text-card-foreground md:px-7 md:pt-6.5 md:pb-5"
    >
      <div className="flex gap-10">
        {activePoint && !statusMessage && (
          <div className="hidden w-60 shrink-0 lg:block xl:w-75">
            {countBlock}
            <p className="mt-2.5 text-muted-foreground">
              {describeChange(
                activePoint,
                points[points.indexOf(activePoint) - 1],
              )}
            </p>
            <dl className="mt-5">
              {pickTopSectors(
                activePoint,
                preview?.sector ?? selectedSector,
              ).map((entry) => (
                <div
                  key={entry.sector}
                  className={cn(
                    "flex min-h-[34px] items-center justify-between gap-3 border-t border-border",
                    preview?.sector === entry.sector && "font-semibold",
                  )}
                >
                  <dt className="flex min-w-0 items-center gap-2">
                    <SectorSwatch sector={entry.sector} />
                    <span className="truncate">{entry.sector}</span>
                  </dt>
                  <dd className="font-semibold tabular-nums">{entry.count}</dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              disabled={!pickedPoint}
              onClick={() => openIndex(pickedIndex)}
              className={cn(SOFT_BUTTON_CLASS, "mt-3.5")}
            >
              {seeStocksLabel}
            </button>
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="flex items-center gap-1.5 text-xl font-semibold tracking-tight">
                Harvest backtest
                {membershipNote && (
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <button
                          type="button"
                          aria-label="How this history is counted"
                          className="inline-flex size-7 items-center justify-center text-muted-foreground hover:text-foreground"
                        />
                      }
                    >
                      <Info className="size-4" />
                    </TooltipTrigger>
                    <TooltipContent side="right" className="max-w-64">
                      {membershipNote}
                    </TooltipContent>
                  </Tooltip>
                )}
              </h2>
              <p className="text-[0.8125rem] text-muted-foreground">
                <span className="max-lg:hidden">
                  Stocks in harvest each week, by sector. Click a week to see
                  them.
                </span>
                <span className="lg:hidden">
                  By sector. Pick a week, then see its stocks.
                </span>
              </p>
            </div>
            {pickedPoint && !statusMessage && (
              <div className="flex items-center gap-1 max-md:w-full">
                <Select
                  ariaLabel="Go to week"
                  value={pickedPoint.weekEnding}
                  onValueChange={(weekEnding) =>
                    openIndex(findWeek(weekEnding))
                  }
                  options={weekOptions}
                  triggerClassName="h-11 w-34 rounded-[10px] text-[0.9375rem] md:w-36"
                />
                <div
                  role="group"
                  aria-label="Period"
                  className="flex gap-0.5 max-md:flex-1"
                >
                  {PERIOD_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={period === option.value}
                      onClick={() => setPeriod(option.value)}
                      className={cn(
                        "h-11 min-w-11 cursor-pointer rounded-[10px] px-2 text-[0.9375rem] font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring max-md:flex-1",
                        period === option.value && "bg-muted",
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {isLoading ? (
            <div className="flex h-64 items-center justify-center">
              <Spinner size="sm" />
            </div>
          ) : statusMessage ? (
            <p className="flex h-64 items-center justify-center text-center text-muted-foreground">
              {statusMessage}
            </p>
          ) : (
            <>
              <div
                role="group"
                aria-label="Sectors"
                className="mt-3.5 max-md:-mx-4 max-md:overflow-x-auto max-md:px-4 max-md:pb-1 max-md:[scrollbar-width:none]"
              >
                <div className="flex flex-wrap gap-1.5 max-md:w-max max-md:flex-col">
                  {chipRows.map((row, rowIndex) => (
                    <div
                      key={rowIndex}
                      className="contents max-md:flex max-md:gap-1.5"
                    >
                      {row.map((sector) => {
                        const selected = sector === selectedSector;
                        return (
                          <button
                            key={sector}
                            type="button"
                            aria-pressed={selected}
                            onClick={() =>
                              setSectorChoice(selected ? null : sector)
                            }
                            className={cn(
                              "flex min-h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-muted pr-2.5 pl-2 text-xs font-medium whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-ring md:min-h-[34px] md:gap-2 md:rounded-[9px] md:pr-3 md:pl-2.5 md:text-sm",
                              selected && "bg-foreground text-background",
                            )}
                          >
                            <SectorSwatch sector={sector} />
                            {sector}
                          </button>
                        );
                      })}
                      {selectedSector && rowIndex === chipRows.length - 1 && (
                        <button
                          type="button"
                          onClick={() => setSectorChoice(null)}
                          className="min-h-8 shrink-0 cursor-pointer px-2.5 text-xs font-semibold whitespace-nowrap hover:underline md:min-h-[34px] md:text-sm"
                        >
                          Show all sectors
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 lg:hidden">
                {countBlock}
              </div>

              <div className="mt-3.5">
                <BacktestChart
                  points={visiblePoints}
                  sectors={sectors}
                  selectedSector={selectedSector}
                  activeIndex={activeIndex}
                  onPreview={handlePreview}
                  onPick={pickIndex}
                  onOpen={openIndex}
                />
              </div>

              <button
                type="button"
                onClick={() => openIndex(pickedIndex)}
                className={cn(SOFT_BUTTON_CLASS, "mt-2 w-full lg:hidden")}
              >
                {seeStocksLabel}
              </button>
            </>
          )}
        </div>
      </div>

      {isWeekOpen && pickedPoint && !statusMessage && (
        <div className="md:mt-5">
          <BacktestWeekStocks
            code={code}
            weekEnding={pickedPoint.weekEnding}
            selectedSector={selectedSector}
            currentSymbols={currentSymbols}
            onStockClick={(member) =>
              openChartInNewTab(member.symbol, member.exchange, lookback)
            }
            onPreviousWeek={
              pickedIndex > 0 ? () => pickIndex(pickedIndex - 1) : null
            }
            onNextWeek={
              pickedIndex < visiblePoints.length - 1
                ? () => pickIndex(pickedIndex + 1)
                : null
            }
            onClose={() => setIsWeekOpen(false)}
          />
        </div>
      )}
    </section>
  );
}
