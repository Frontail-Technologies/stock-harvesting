"use client";

import { useMemo, useState, type ReactNode } from "react";
import type { DashboardCardData, DashboardItem } from "@/types/dashboard";
import { cn } from "@/utils/cn";
import { formatSigned, toneClassForValue } from "@/utils/format-signed";
import { buildHarvestBarLayout, type HarvestBarLayout } from "../lib/harvest-bar-layout";

const BAR_TEXT_CLASS = "block py-1 pr-2 pl-2 text-left wrap-anywhere";

function HarvestBar({ row, selected }: { row: HarvestBarLayout; selected: boolean }) {
  const { item, startPct, widthPct, zeroPct, isCut } = row;
  const textStyle = { marginLeft: `${zeroPct}%` };

  return (
    <span className="relative block min-w-0 flex-1 text-sm leading-tight font-medium">
      <span className={BAR_TEXT_CLASS} style={textStyle}>
        {item.label}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 text-[#14140f]"
        style={{
          backgroundColor: item.color,
          clipPath: `inset(0 ${Math.max(100 - startPct - widthPct, 0)}% 0 ${startPct}% round 6px)`,
        }}
      >
        <span className={BAR_TEXT_CLASS} style={textStyle}>
          {item.label}
        </span>
        {isCut && (
          <span
            className="absolute inset-y-0 w-1.5 -skew-x-12 bg-card"
            style={{ left: `calc(${startPct + widthPct}% - 22px)` }}
          />
        )}
      </span>
      {selected && (
        <span
          aria-hidden
          className="absolute inset-y-0 rounded-md ring-2 ring-foreground"
          style={{ left: `${startPct}%`, width: `${widthPct}%` }}
        />
      )}
    </span>
  );
}

type HarvestBarsProps = {
  card: DashboardCardData;
  collapsedCount?: number;
  mobileCollapsedCount?: number;
  moreLabel?: (total: number) => string;
  emptyState?: ReactNode;
};

export function HarvestBars({
  card,
  collapsedCount = Infinity,
  mobileCollapsedCount = collapsedCount,
  moreLabel = (total) => `Show all ${total}`,
  emptyState,
}: HarvestBarsProps) {
  const [expanded, setExpanded] = useState(false);
  const { items, crossFilter, onItemClick } = card;
  const { rows, cutLabel } = useMemo(
    () => buildHarvestBarLayout(items, expanded ? Infinity : collapsedCount),
    [items, expanded, collapsedCount],
  );

  if (items.length === 0) {
    return emptyState ?? <p className="py-3 text-sm text-muted-foreground">Nothing to show here yet.</p>;
  }

  const activate = (item: DashboardItem) => {
    if (crossFilter) crossFilter.onSelectLabel(item.label);
    else onItemClick?.(item);
  };
  const isClickable = Boolean(crossFilter ?? onItemClick);

  return (
    <div className="min-w-0">
      <ul>
        {rows.map((row, index) => {
          const { item } = row;
          const selected = crossFilter?.selectedLabel === item.label;
          const muted = Boolean(crossFilter?.selectedLabel) && !selected;
          const content = (
            <>
              <span
                className={cn(
                  "min-w-14 shrink-0 text-left text-sm font-semibold whitespace-nowrap tabular-nums",
                  toneClassForValue(item.value),
                )}
              >
                {formatSigned(item.value)}
              </span>
              <HarvestBar row={row} selected={selected} />
            </>
          );
          const rowClass = cn(
            "flex w-full items-center gap-3 rounded-lg py-[3px] outline-none transition-opacity",
            muted && "opacity-40",
          );

          return (
            <li
              key={`${item.exchange ?? ""}:${item.label}`}
              className={cn(!expanded && index >= mobileCollapsedCount && "max-md:hidden")}
            >
              {isClickable ? (
                <button
                  type="button"
                  onClick={() => activate(item)}
                  aria-pressed={crossFilter ? selected : undefined}
                  title={
                    crossFilter
                      ? selected
                        ? "Click to clear this filter"
                        : `Show only ${item.label}`
                      : `Open ${item.label} in Charts`
                  }
                  className={cn(
                    rowClass,
                    "cursor-pointer hover:brightness-95 focus-visible:ring-2 focus-visible:ring-ring dark:hover:brightness-110",
                  )}
                >
                  {content}
                </button>
              ) : (
                <div className={rowClass}>{content}</div>
              )}
            </li>
          );
        })}
      </ul>

      {cutLabel && (
        <p className="mt-1.5 border-t border-border pt-2 text-[0.8125rem] text-muted-foreground">
          {cutLabel} is off the scale, so its bar is cut.
        </p>
      )}

      {items.length > mobileCollapsedCount && (
        <button
          type="button"
          onClick={() => setExpanded((current) => !current)}
          aria-expanded={expanded}
          className={cn(
            "mt-1 min-h-11 cursor-pointer text-[0.9375rem] font-medium text-foreground outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring",
            items.length <= collapsedCount && "md:hidden",
          )}
        >
          {expanded ? "Show less" : moreLabel(items.length)}
        </button>
      )}
    </div>
  );
}
