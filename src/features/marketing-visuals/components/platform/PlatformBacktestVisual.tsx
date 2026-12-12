import { ArrowDownRight, ArrowUpRight, ChevronDown, Info } from "lucide-react";
import { colorForDashboardLabel } from "@/features/dashboard/lib/dashboard-widget-colors";
import { cn } from "@/utils/cn";
import {
  BACKTEST_EXAMPLE_SECTORS,
  buildBacktestExampleWeeks,
  MEMBERSHIP_EXAMPLE,
  type MembershipExampleRow,
} from "../../lib/platform-example-data";

const CHART_HEIGHT = 220;
const AXIS_WIDTH = 30;

function formatWeek(date: string, withDay: boolean) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(
    "en-IN",
    withDay
      ? { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }
      : { month: "short", year: "2-digit", timeZone: "UTC" },
  );
}

function niceMaxFor(value: number) {
  return Math.ceil(value / 5) * 5;
}

export function PlatformBacktestVisual({
  weeks: weekCount = 52,
  className,
}: {
  weeks?: number;
  className?: string;
}) {
  const weeks = buildBacktestExampleWeeks(weekCount);
  const niceMax = niceMaxFor(Math.max(...weeks.map((week) => week.total)));
  const ticks = [0, niceMax / 2, niceMax];
  const slot = 100 / weeks.length;
  const barWidth = slot * 0.72;
  const selectedIndex = weeks.length - 1;
  const hoverIndex = Math.round(weeks.length * 0.72);
  const hoverWeek = weeks[hoverIndex];
  const hoverSector = hoverWeek.sectors[0];
  const labelEvery = Math.ceil(weeks.length / 7);

  return (
    <section
      role="img"
      aria-label="The Harvest Backtest chart: how many stocks qualified each week, stacked by sector, with example data"
      className={cn(
        "pointer-events-none flex flex-col gap-4 rounded-xl border border-border bg-card p-4 select-none sm:p-5",
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            Harvest Backtest
          </h2>
          <div className="mt-0.5 flex items-center gap-1.5">
            <p className="text-xs text-muted-foreground">
              Historical results, grouped by sector
            </p>
            <Info className="size-3.5 text-muted-foreground/70" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden h-8 w-36 items-center justify-between rounded-md border border-input bg-background px-2.5 text-xs font-medium sm:flex">
            {formatWeek(weeks[selectedIndex].weekEnding, true)}
            <ChevronDown className="size-3.5 text-muted-foreground" />
          </span>
          <div className="flex items-center gap-0.5 rounded-lg border border-border bg-muted/40 p-0.5">
            {["1Y", "3Y", "All"].map((option) => (
              <span
                key={option}
                className={cn(
                  "flex h-7 items-center rounded-md px-2.5 text-xs font-medium",
                  option === "1Y"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground",
                )}
              >
                {option}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {BACKTEST_EXAMPLE_SECTORS.map((sector) => (
          <span
            key={sector}
            className="flex items-center gap-1.5 rounded-full border border-border/70 bg-muted/30 px-2.5 py-1 text-xs font-medium text-foreground"
          >
            <span
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: colorForDashboardLabel(sector) }}
            />
            {sector}
          </span>
        ))}
      </div>

      <div className="flex">
        <div
          className="relative shrink-0 text-right text-[0.6875rem] text-muted-foreground tabular-nums"
          style={{ width: AXIS_WIDTH, height: CHART_HEIGHT }}
        >
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute right-1.5 -translate-y-1/2"
              style={{ top: `${(1 - tick / niceMax) * 100}%` }}
            >
              {tick}
            </span>
          ))}
        </div>
        <div className="relative min-w-0 flex-1">
          <div
            className="relative border-l border-border"
            style={{ height: CHART_HEIGHT }}
          >
            <svg
              viewBox={`0 0 100 ${CHART_HEIGHT}`}
              preserveAspectRatio="none"
              className="absolute inset-0 size-full overflow-visible"
              aria-hidden="true"
            >
              {ticks.map((tick) => {
                const y = (1 - tick / niceMax) * CHART_HEIGHT;
                return (
                  <line
                    key={tick}
                    x1={0}
                    x2={100}
                    y1={y}
                    y2={y}
                    className="stroke-border/50"
                    strokeWidth={1}
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
              {weeks.map((week, index) => {
                let cursor = CHART_HEIGHT;
                return week.sectors.map((entry) => {
                  const height = (entry.count / niceMax) * CHART_HEIGHT;
                  cursor -= height;
                  return (
                    <rect
                      key={`${week.weekEnding}-${entry.sector}`}
                      x={index * slot}
                      y={cursor}
                      width={barWidth}
                      height={height}
                      fill={colorForDashboardLabel(entry.sector)}
                      opacity={
                        index === hoverIndex || index === selectedIndex
                          ? 1
                          : 0.85
                      }
                    />
                  );
                });
              })}
              <rect
                x={selectedIndex * slot}
                y={CHART_HEIGHT - 2}
                width={slot}
                height={2}
                className="fill-primary"
              />
            </svg>
            <div
              className="absolute inset-y-0 w-px bg-foreground/20"
              style={{ left: `${(hoverIndex + 0.36) * slot}%` }}
            />
            <div
              className="absolute border-[1.75px] border-foreground/70"
              style={{
                left: `${hoverIndex * slot}%`,
                width: `${barWidth}%`,
                bottom: 0,
                height: `${(hoverSector.count / niceMax) * 100}%`,
              }}
            />
            <div
              className="absolute z-10 w-max -translate-x-1/2 rounded-lg border border-border bg-popover px-3 py-2 text-popover-foreground shadow-md"
              style={{
                left: `${(hoverIndex + 0.36) * slot}%`,
                bottom: `calc(${(hoverWeek.total / niceMax) * 100}% + 12px)`,
              }}
            >
              <div className="text-xs font-semibold text-foreground">
                {formatWeek(hoverWeek.weekEnding, true)}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs">
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{
                    backgroundColor: colorForDashboardLabel(hoverSector.sector),
                  }}
                />
                <span className="text-muted-foreground">
                  {hoverSector.sector}:
                </span>
                <span className="font-semibold tabular-nums">
                  {hoverSector.count}
                </span>
                <span className="text-muted-foreground">| Total:</span>
                <span className="font-semibold tabular-nums">
                  {hoverWeek.total}
                </span>
              </div>
            </div>
          </div>
          <div className="relative mt-2 h-4 text-[0.6875rem] text-muted-foreground">
            {weeks.map((week, index) =>
              index % labelEvery === 0 ? (
                <span
                  key={week.weekEnding}
                  className="absolute -translate-x-1/2 whitespace-nowrap first:translate-x-0"
                  style={{ left: `${(index + 0.36) * slot}%` }}
                >
                  {formatWeek(week.weekEnding, false)}
                </span>
              ) : null,
            )}
          </div>
        </div>
      </div>
      <span className="self-end text-[0.625rem] font-medium tracking-wide text-muted-foreground/70 uppercase">
        Example data
      </span>
    </section>
  );
}

function MembershipCard({
  tone,
  rows,
}: {
  tone: "in" | "out";
  rows: MembershipExampleRow[];
}) {
  const Icon = tone === "in" ? ArrowUpRight : ArrowDownRight;
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border bg-card p-3">
      <div>
        <h3 className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
          <Icon
            className={cn(
              "size-4",
              tone === "in" ? "text-success" : "text-danger",
            )}
          />
          {tone === "in" ? "Stocks In This Week" : "Stocks Out This Week"} (
          {rows.length})
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground">vs previous week</p>
      </div>
      <table className="w-full text-sm whitespace-nowrap">
        <thead>
          <tr className="border-b border-border/60">
            <th className="h-8 w-12 px-3 text-right text-xs font-semibold text-muted-foreground">
              Sr. No.
            </th>
            <th className="h-8 px-3 text-left text-xs font-semibold text-muted-foreground">
              Symbol
            </th>
            <th className="h-8 px-3 text-left text-xs font-semibold text-muted-foreground">
              Stock Name
            </th>
            <th className="hidden h-8 px-3 text-left text-xs font-semibold text-muted-foreground sm:table-cell">
              Exchange
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={row.symbol}
              className="border-b border-border/60 last:border-0"
            >
              <td className="h-10 px-3 text-right text-muted-foreground tabular-nums">
                {index + 1}
              </td>
              <td className="px-3 font-semibold text-primary">{row.symbol}</td>
              <td className="max-w-40 truncate px-3 text-foreground">
                {row.name}
              </td>
              <td className="hidden px-3 text-muted-foreground sm:table-cell">
                BSE
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PlatformWeeklyChangesVisual({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label="Stocks that entered and left the list this week, with example data"
      className={cn(
        "pointer-events-none grid gap-4 select-none lg:grid-cols-2",
        className,
      )}
    >
      <MembershipCard tone="in" rows={MEMBERSHIP_EXAMPLE.entered} />
      <MembershipCard tone="out" rows={MEMBERSHIP_EXAMPLE.exited} />
    </div>
  );
}
