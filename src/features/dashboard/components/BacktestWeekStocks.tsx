"use client";

import { useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import {
  useWeeklyStrongBacktestWeekDetail,
  type WeeklyStrongBacktestWeekDetailMember,
} from "@/features/weekly-strong-backtest";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/utils/cn";
import { harvestBarColorForLabel } from "../lib/dashboard-widget-colors";
import { formatMediumDate } from "../lib/format-as-of-date";

const UNCLASSIFIED_SECTOR = "Other";
const BUTTON_CLASS =
  "flex h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-muted text-[0.9375rem] font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40";

type SectorGroup = { sector: string; members: WeeklyStrongBacktestWeekDetailMember[] };

function groupBySector(members: WeeklyStrongBacktestWeekDetailMember[]): SectorGroup[] {
  const groups = new Map<string, WeeklyStrongBacktestWeekDetailMember[]>();
  for (const member of members) {
    const sector = member.sector ?? UNCLASSIFIED_SECTOR;
    groups.set(sector, [...(groups.get(sector) ?? []), member]);
  }
  return [...groups]
    .map(([sector, sectorMembers]) => ({
      sector,
      members: [...sectorMembers].sort((a, b) => a.symbol.localeCompare(b.symbol)),
    }))
    .sort((a, b) => b.members.length - a.members.length || a.sector.localeCompare(b.sector));
}

type BacktestWeekStocksProps = {
  code: string;
  weekEnding: string;
  selectedSector: string | null;
  currentSymbols: ReadonlySet<string>;
  onStockClick: (member: WeeklyStrongBacktestWeekDetailMember) => void;
  onPreviousWeek: (() => void) | null;
  onNextWeek: (() => void) | null;
  onClose: () => void;
};

export function BacktestWeekStocks({
  code,
  weekEnding,
  selectedSector,
  currentSymbols,
  onStockClick,
  onPreviousWeek,
  onNextWeek,
  onClose,
}: BacktestWeekStocksProps) {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const { members, isLoading, isFetching, isError } = useWeeklyStrongBacktestWeekDetail({
    code,
    weekEnding,
  });
  const groups = useMemo(
    () =>
      groupBySector(
        selectedSector ? members.filter((member) => member.sector === selectedSector) : members,
      ),
    [members, selectedSector],
  );
  const stockCount = groups.reduce((sum, group) => sum + group.members.length, 0);
  const dateLabel = formatMediumDate(weekEnding);
  const countLabel = `${stockCount} ${stockCount === 1 ? "stock" : "stocks"}${
    selectedSector ? ` in ${selectedSector}` : ""
  }`;

  const weekButtons = (
    <>
      <button
        type="button"
        aria-label="Week before"
        disabled={!onPreviousWeek}
        onClick={() => onPreviousWeek?.()}
        className={BUTTON_CLASS}
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Week after"
        disabled={!onNextWeek}
        onClick={() => onNextWeek?.()}
        className={BUTTON_CLASS}
      >
        <ChevronRight className="size-5" />
      </button>
    </>
  );

  const legend = (
    <p className="flex items-center gap-2 text-[0.8125rem] text-muted-foreground">
      <span aria-hidden className="size-2.5 rounded-full bg-primary" />
      still in harvest today
    </p>
  );

  const list = isLoading ? (
    <div className="flex justify-center py-10">
      <Spinner size="sm" />
    </div>
  ) : isError ? (
    <p className="py-6 text-muted-foreground">Couldn&apos;t load this week&apos;s stocks.</p>
  ) : groups.length === 0 ? (
    <p className="py-6 text-muted-foreground">No stocks were in harvest that week.</p>
  ) : (
    <div
      aria-busy={isFetching}
      className={cn("mt-3.5 gap-9 md:columns-2 lg:columns-3 xl:columns-4", isFetching && "opacity-60")}
    >
      {groups.map((group) => (
        <section key={group.sector} className="break-inside-avoid pb-4.5">
          <h4 className="flex items-center justify-between gap-3 pb-1.5 text-sm font-medium text-muted-foreground">
            <span className="flex min-w-0 items-center gap-2">
              <span
                aria-hidden
                className="size-2.5 shrink-0 rounded-[3px]"
                style={{ backgroundColor: harvestBarColorForLabel(group.sector) }}
              />
              {group.sector}
            </span>
            <span className="tabular-nums">{group.members.length}</span>
          </h4>
          {group.members.map((member) => (
            <button
              key={`${member.exchange}:${member.symbol}`}
              type="button"
              onClick={() => onStockClick(member)}
              title={`Open ${member.symbol} in Charts`}
              className="flex h-12 w-full cursor-pointer items-center justify-between gap-3 border-t border-border text-left text-[0.9375rem] outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:h-10"
            >
              <span className="flex shrink-0 items-center gap-2 font-semibold">
                {member.symbol}
                {currentSymbols.has(`${member.exchange}:${member.symbol}`) && (
                  <span role="img" aria-label="Still in harvest today" className="size-2.5 rounded-full bg-primary" />
                )}
              </span>
              <span className="truncate text-[0.8125rem] text-muted-foreground">{member.name}</span>
            </button>
          ))}
        </section>
      ))}
    </div>
  );

  if (isMobile) {
    return (
      <Dialog open onOpenChange={(open) => !open && onClose()}>
        <DialogContent
          showCloseButton={false}
          className="top-0 left-0 flex h-dvh max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none bg-card p-0 ring-0 sm:max-w-none"
        >
          <div className="flex shrink-0 items-center gap-2 border-b border-border px-3 pt-[calc(0.5rem+env(safe-area-inset-top))] pb-2">
            <button type="button" aria-label="Back to dashboard" onClick={onClose} className={cn(BUTTON_CLASS, "bg-transparent")}>
              <ChevronLeft className="size-5" />
            </button>
            <div className="min-w-0 flex-1">
              <DialogTitle className="text-lg leading-tight font-semibold">{dateLabel}</DialogTitle>
              {!isLoading && <p className="truncate text-[0.8125rem] text-muted-foreground">{countLabel}</p>}
            </div>
            {weekButtons}
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            {legend}
            {list}
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <div className="border-t border-border pt-4.5">
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold tracking-tight">
            {isLoading ? dateLabel : `${countLabel}, ${dateLabel}`}
          </h3>
          {legend}
        </div>
        {weekButtons}
        <button type="button" onClick={onClose} className={cn(BUTTON_CLASS, "px-4")}>
          Close
        </button>
      </div>
      {list}
    </div>
  );
}
