"use client";

import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useCurrency } from "@/features/currency";
import {
  useCollectionWeeklyStrongStocks,
  type CollectionRelativeStrengthMetric,
} from "@/features/market-collections";
import type { ScannerLookbackMultiplier } from "@/features/scanner/types";
import {
  useWeeklyStrongBacktestMembershipChanges,
  type WeeklyStrongBacktestMembershipChangeMember,
} from "@/features/weekly-strong-backtest";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { cn } from "@/utils/cn";
import { formatMediumDate } from "../lib/format-as-of-date";
import { formatSigned, toneClassForValue } from "@/utils/format-signed";
import { openChartInNewTab } from "../lib/open-chart-in-new-tab";

const COLLAPSED_COUNT = 3;
const CARD_CLASS = "rounded-[18px] bg-card px-4 text-card-foreground md:px-7";
const HEAD_CLASS = "border-b border-border pb-1.5 text-[0.8125rem] font-medium text-muted-foreground";
const NUMBER_CLASS = "border-b border-border pl-2 text-right whitespace-nowrap tabular-nums";

type Tone = "in" | "out";
type StrengthBySymbol = ReadonlyMap<string, CollectionRelativeStrengthMetric>;

function MembershipTable({
  tone,
  members,
  strengthBySymbol,
  isLoading,
  isError,
  onRowClick,
  className,
}: {
  tone: Tone;
  members: WeeklyStrongBacktestMembershipChangeMember[];
  strengthBySymbol: StrengthBySymbol;
  isLoading: boolean;
  isError: boolean;
  onRowClick: (member: WeeklyStrongBacktestMembershipChangeMember) => void;
  className?: string;
}) {
  const { formatStockCurrency } = useCurrency();
  const [expanded, setExpanded] = useState(false);
  const Icon = tone === "in" ? ArrowUpRight : ArrowDownRight;
  const title = tone === "in" ? "Stocks In This Week" : "Stocks Out This Week";
  const visibleMembers = expanded ? members : members.slice(0, COLLAPSED_COUNT);
  const emptyMessage = isLoading
    ? "Loading..."
    : isError
      ? "Couldn't load this list."
      : tone === "in"
        ? "No stocks entered this week."
        : "No stocks left this week.";

  return (
    <div className={cn("min-w-0 lg:flex-1", className)}>
      <h2 className="mb-2 hidden items-center gap-2 text-base font-semibold tracking-tight md:flex">
        <Icon className={cn("size-4.5", tone === "in" ? "text-success" : "text-danger")} aria-hidden />
        {title} ({members.length})
      </h2>
      <table className="w-full table-fixed border-collapse text-[0.9375rem]">
        <caption className="sr-only">{title}</caption>
        <thead>
          <tr>
            <th scope="col" className={cn(HEAD_CLASS, "text-left")}>
              Stock
            </th>
            <th scope="col" className={cn(HEAD_CLASS, "w-26 text-right md:w-28")}>
              Close
            </th>
            <th scope="col" className={cn(HEAD_CLASS, "w-20 text-right md:w-24")}>
              55 days
            </th>
          </tr>
        </thead>
        <tbody>
          {visibleMembers.map((member) => {
            const strength = strengthBySymbol.get(`${member.exchange}:${member.symbol}`);
            return (
              <tr
                key={`${member.exchange}:${member.symbol}`}
                onClick={() => onRowClick(member)}
                className="cursor-pointer hover:bg-muted/60"
              >
                <th scope="row" className="border-b border-border p-0 text-left font-normal">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onRowClick(member);
                    }}
                    title={`Open ${member.symbol} in Charts`}
                    className="flex min-h-14 w-full min-w-0 cursor-pointer flex-col justify-center text-left outline-none focus-visible:ring-2 focus-visible:ring-ring md:min-h-11.5 md:flex-row md:items-baseline md:justify-start md:gap-2.5 md:py-3"
                  >
                    <span className="shrink-0 font-semibold">{member.symbol}</span>
                    <span className="max-w-full min-w-0 truncate text-[0.8125rem] text-muted-foreground">
                      {member.name}
                    </span>
                  </button>
                </th>
                <td className={NUMBER_CLASS}>
                  {strength ? formatStockCurrency(strength.close, strength.exchange) : "—"}
                </td>
                <td className={cn(NUMBER_CLASS, "font-medium", toneClassForValue(strength?.change55dPct))}>
                  {strength ? formatSigned(strength.change55dPct, "%") : "—"}
                </td>
              </tr>
            );
          })}
          {members.length === 0 && (
            <tr>
              <td colSpan={3} className="py-4 text-muted-foreground">
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {members.length > COLLAPSED_COUNT && (
        <button
          type="button"
          onClick={() => setExpanded((current) => !current)}
          aria-expanded={expanded}
          className="min-h-11 cursor-pointer text-[0.9375rem] font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        >
          {expanded ? "Show less" : `Show all ${members.length}`}
        </button>
      )}
    </div>
  );
}

export function HarvestWeekSummary({
  code,
  memberCount,
  lookback,
  strengthMetrics,
}: {
  code: string;
  memberCount: number;
  lookback: ScannerLookbackMultiplier;
  strengthMetrics: CollectionRelativeStrengthMetric[];
}) {
  const [mobileTone, setMobileTone] = useState<Tone>("in");
  const harvest = useCollectionWeeklyStrongStocks({ code, lookback });
  const changes = useWeeklyStrongBacktestMembershipChanges({ code, lookback });
  const { enteredStocks, exitedStocks, isLoading, isError, inProgress, asOf, available } = changes;

  const strengthBySymbol = useMemo<StrengthBySymbol>(
    () => new Map(strengthMetrics.map((metric) => [`${metric.exchange}:${metric.symbol}`, metric])),
    [strengthMetrics],
  );

  const handleRowClick = (member: WeeklyStrongBacktestMembershipChangeMember) => {
    openChartInNewTab(member.symbol, member.exchange, lookback);
  };

  const comparisonLabel = inProgress
    ? `Live${asOf ? ` as of ${formatMediumDate(asOf)}` : ""}, compared with the last completed week.`
    : "Compared with the week before.";
  const countText = harvest.data ? harvest.items.length : "–";
  const isUnavailable = !isLoading && !isError && !available;
  const tableProps = { strengthBySymbol, isLoading, isError, onRowClick: handleRowClick };

  return (
    <section
      aria-label="This week"
      className="max-md:contents md:flex md:flex-row md:flex-wrap md:items-start md:gap-x-11 md:gap-y-5 md:rounded-[18px] md:bg-card md:px-7 md:pt-5 md:pb-3 md:text-card-foreground"
    >
      <div className={cn(CARD_CLASS, "py-3 max-md:order-first max-md:flex max-md:items-center max-md:gap-3 md:w-44 md:p-0 max-xl:md:w-full")}>
        <div className="hidden font-medium md:block">In harvest this week</div>
        <div className="flex items-baseline gap-2.5 tabular-nums md:mt-1.5">
          <span className="text-[2.625rem] leading-none font-semibold tracking-tighter md:text-[4rem]">
            {countText}
          </span>
          <span className="hidden text-[1.0625rem] text-muted-foreground md:inline">of {memberCount}</span>
        </div>
        <div className="leading-snug md:hidden">
          <div>of {memberCount} stocks</div>
          <div className="text-[0.8125rem] text-muted-foreground">in harvest this week</div>
        </div>
      </div>

      <div className={cn(CARD_CLASS, "min-w-0 flex-1 pt-4 pb-2 md:p-0")}>
        <h2 className="text-xl font-semibold tracking-tight md:hidden">Changes this week</h2>
        {isUnavailable ? (
          <p className="py-3 text-muted-foreground">
            Weekly changes are not available for this segment yet.
          </p>
        ) : (
          <>
            <SegmentedControl
              label="Changes this week"
              value={mobileTone}
              options={[
                { value: "in", label: `Stocks In (${enteredStocks.length})` },
                { value: "out", label: `Stocks Out (${exitedStocks.length})` },
              ]}
              onValueChange={setMobileTone}
              className="my-3 md:hidden"
            />
            <div className="flex flex-col items-stretch gap-5 lg:flex-row lg:items-start lg:gap-11">
              <MembershipTable
                tone="in"
                members={enteredStocks}
                className={cn(mobileTone !== "in" && "max-md:hidden")}
                {...tableProps}
              />
              <MembershipTable
                tone="out"
                members={exitedStocks}
                className={cn(mobileTone !== "out" && "max-md:hidden")}
                {...tableProps}
              />
            </div>
            {!isLoading && !isError && (
              <p className="py-2 text-[0.8125rem] text-muted-foreground">{comparisonLabel}</p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
