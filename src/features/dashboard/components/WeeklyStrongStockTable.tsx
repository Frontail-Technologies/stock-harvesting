"use client";

import { useMemo, useRef, useState, type PointerEvent } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Download, FileSpreadsheet, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useCurrency } from "@/features/currency";
import {
  useCollectionWeeklyStrongStocks,
  type CollectionWeeklyStrongStock,
} from "@/features/market-collections";
import { Select } from "@/components/ui/select";
import { useScannerUiStore } from "@/features/scanner";
import type { ScannerLookbackMultiplier } from "@/features/scanner/types";
import { StockQuickChartPreview } from "@/features/stocks";
import { cn } from "@/utils/cn";
import { formatCompactVolume } from "@/utils/formatters";
import { filterWeeklyStrongByCrossFilter, type CrossFilterState } from "../lib/dashboard-cross-filter";
import {
  exportWeeklyStrongStocksToCsv,
  exportWeeklyStrongStocksToXlsx,
} from "../lib/export-weekly-strong-stocks";
import { formatMediumDate } from "../lib/format-as-of-date";
import { formatSigned, toneClassForValue } from "@/utils/format-signed";
import { formatWeeksHeld } from "../lib/format-weeks-held";
import { openChartInNewTab } from "../lib/open-chart-in-new-tab";

type SortKey = "symbol" | "close" | "changePct" | "returnPct" | "inSince" | "volume";
type SortDirection = "asc" | "desc";

type SortState = { key: SortKey; direction: SortDirection };

const COLLAPSED_COUNT = 12;

const SORTABLE_COLUMNS: Array<{ key: SortKey; label: string; className: string }> = [
  { key: "symbol", label: "Stock", className: "text-left" },
  { key: "close", label: "Close", className: "w-[14%] text-right" },
  { key: "changePct", label: "Day change", className: "w-[13%] text-right" },
  { key: "returnPct", label: "Return since entry", className: "w-[16%] text-right" },
  { key: "inSince", label: "In harvest since", className: "w-[16%] text-right" },
  { key: "volume", label: "Volume", className: "w-[11%] text-right" },
];

const MOBILE_SORT_OPTIONS = [
  { value: "changePct", label: "Biggest move" },
  { value: "returnPct", label: "Best return" },
  { value: "inSince", label: "Newest entry" },
];

const CELL_CLASS = "border-t border-border pl-3 text-right tabular-nums";

function compareRows(a: CollectionWeeklyStrongStock, b: CollectionWeeklyStrongStock, key: SortKey) {
  const av = a[key];
  const bv = b[key];
  if (av === null || bv === null) {
    if (av === bv) return 0;
    return av === null ? -1 : 1;
  }
  if (typeof av === "number" && typeof bv === "number") return av - bv;
  return String(av).localeCompare(String(bv));
}

export function WeeklyStrongStockTable({
  code,
  crossFilter,
  lookback,
}: {
  code: string;
  crossFilter?: CrossFilterState;
  lookback: ScannerLookbackMultiplier;
}) {
  const setScannerStock = useScannerUiStore((state) => state.setSelectedStock);
  const { formatStockCurrency } = useCurrency();
  const { items, weekEnding, isLoading, isFetching, isError } = useCollectionWeeklyStrongStocks({ code, lookback });
  const [q, setQ] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [sort, setSort] = useState<SortState>({
    key: "changePct",
    direction: "desc",
  });
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [preview, setPreview] = useState<{
    symbol: string;
    x: number;
    rowTop: number;
    rowBottom: number;
  } | null>(null);
  const [isExportingXlsx, setIsExportingXlsx] = useState(false);

  const crossFilteredItems = useMemo(
    () => (crossFilter ? filterWeeklyStrongByCrossFilter(items, crossFilter) : items),
    [items, crossFilter]
  );

  const filteredItems = useMemo(() => {
    const query = q.trim().toLowerCase();
    const base = query
      ? crossFilteredItems.filter(
          (item) =>
            item.symbol.toLowerCase().includes(query) || item.name.toLowerCase().includes(query)
        )
      : crossFilteredItems;

    const sorted = [...base].sort((a, b) => compareRows(a, b, sort.key));
    return sort.direction === "asc" ? sorted : sorted.reverse();
  }, [crossFilteredItems, q, sort]);

  const handleSort = (key: SortKey) => {
    setSort((current) =>
      current.key === key
        ? { key, direction: current.direction === "asc" ? "desc" : "asc" }
        : {
            key,
            direction: key === "symbol" ? "asc" : "desc",
          }
    );
  };

  const clearPreviewTimer = () => {
    if (!hoverTimeoutRef.current) return;
    clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = null;
  };

  const handleRowEnter = (
    item: CollectionWeeklyStrongStock,
    event: PointerEvent<HTMLTableRowElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();

    clearPreviewTimer();
    hoverTimeoutRef.current = setTimeout(() => {
      setPreview({
        symbol: item.symbol,
        x: event.clientX,
        rowTop: rect.top,
        rowBottom: rect.bottom,
      });
    }, 320);
  };

  const handleRowMove = (
    item: CollectionWeeklyStrongStock,
    event: PointerEvent<HTMLTableRowElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();

    setPreview((current) =>
      current?.symbol === item.symbol
        ? { symbol: item.symbol, x: event.clientX, rowTop: rect.top, rowBottom: rect.bottom }
        : current
    );
  };

  const handleRowLeave = () => {
    clearPreviewTimer();
    setPreview(null);
  };

  const previewItem = preview ? filteredItems.find((item) => item.symbol === preview.symbol) : undefined;
  const visibleItems = showAll ? filteredItems : filteredItems.slice(0, COLLAPSED_COUNT);
  const emptyMessage = isLoading
    ? "Loading..."
    : isError
      ? "Couldn't load this list."
      : q
        ? "No matches for your search."
        : "No stocks are in harvest for this selection.";
  const mobileSortValue = MOBILE_SORT_OPTIONS.some((option) => option.value === sort.key) ? sort.key : "";

  const handleStockClick = (item: CollectionWeeklyStrongStock) => {
    setScannerStock({
      symbol: item.symbol,
      name: item.name,
      exchange: item.exchange,
      close: item.close,
      changePct: item.changePct,
      volume: item.volume,
      hasMarketData: true,
    });

    openChartInNewTab(item.symbol, item.exchange, lookback);
  };

  const exportFilename = `harvest-results-${code}-${new Date().toISOString().slice(0, 10)}`;

  const handleExportCsv = () => {
    exportWeeklyStrongStocksToCsv(filteredItems, `${exportFilename}.csv`);
  };

  const handleExportXlsx = async () => {
    if (isExportingXlsx) return;
    setIsExportingXlsx(true);
    try {
      await exportWeeklyStrongStocksToXlsx(filteredItems, `${exportFilename}.xlsx`);
    } finally {
      setIsExportingXlsx(false);
    }
  };

  return (
    <section
      aria-label="In harvest now"
      className="relative rounded-[18px] bg-card px-4 pt-4 pb-2 text-card-foreground md:px-7 md:pt-6 md:pb-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <h2 className="text-xl font-semibold tracking-tight">In harvest now</h2>
          {isFetching && <Spinner size="sm" />}
        </div>
        <Select
          ariaLabel="Sort stocks"
          value={mobileSortValue}
          onValueChange={(value) => setSort({ key: value as SortKey, direction: "desc" })}
          options={MOBILE_SORT_OPTIONS}
          placeholder="Sort"
          className="lg:hidden"
          triggerClassName="h-11 w-38 rounded-[10px] border-0 bg-transparent px-2 font-medium dark:bg-transparent"
        />
        <div className="flex w-full gap-2 md:w-auto">
          <Input
            type="search"
            value={q}
            onChange={(event) => setQ(event.target.value)}
            aria-label="Find in this list"
            placeholder="Symbol or name"
            className="h-11 min-w-0 flex-1 rounded-[10px] border-0 bg-muted px-3.5 text-base md:w-55 md:flex-none md:text-[0.9375rem] dark:bg-muted"
          />
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  disabled={filteredItems.length === 0 || isExportingXlsx}
                  aria-busy={isExportingXlsx}
                  className="h-11 shrink-0 gap-2 rounded-[10px] bg-muted px-4 text-[0.9375rem] font-medium"
                />
              }
            >
              {isExportingXlsx ? <Spinner size="sm" /> : <Download className="size-4" />}
              Export
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleExportCsv} className="gap-2">
                <FileText className="size-3.5" />
                Export as CSV
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => void handleExportXlsx()} className="gap-2">
                <FileSpreadsheet className="size-3.5" />
                Export as XLSX
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="mt-2 hidden lg:block">
        <table className="w-full table-fixed border-collapse text-[0.9375rem]">
          <thead>
            <tr>
              {SORTABLE_COLUMNS.map((column) => {
                const active = sort.key === column.key;
                const Icon = active ? (sort.direction === "asc" ? ArrowUp : ArrowDown) : ArrowUpDown;
                return (
                  <th
                    key={column.key}
                    scope="col"
                    aria-sort={active ? (sort.direction === "asc" ? "ascending" : "descending") : undefined}
                    className={cn("p-0", column.className)}
                  >
                    <button
                      type="button"
                      onClick={() => handleSort(column.key)}
                      className={cn(
                        "group/sort inline-flex min-h-11 cursor-pointer items-center gap-1 text-sm font-medium outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                        active ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {column.label}
                      <Icon
                        aria-hidden
                        className={cn("size-3.5", !active && "hidden group-hover/sort:block")}
                      />
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visibleItems.map((item) => (
              <tr
                key={`${item.exchange}:${item.symbol}`}
                onPointerEnter={(event) => handleRowEnter(item, event)}
                onPointerMove={(event) => handleRowMove(item, event)}
                onPointerLeave={handleRowLeave}
                onClick={() => handleStockClick(item)}
                className="cursor-pointer hover:bg-muted/60"
              >
                <th scope="row" className="border-t border-border p-0 text-left font-normal">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleStockClick(item);
                    }}
                    className="flex min-h-14 w-full cursor-pointer flex-col justify-center text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="font-semibold">{item.symbol}</span>
                    <span className="max-w-full truncate text-[0.8125rem] text-muted-foreground">
                      {item.name}
                    </span>
                  </button>
                </th>
                <td className={CELL_CLASS}>{formatStockCurrency(item.close, item.exchange)}</td>
                <td className={cn(CELL_CLASS, "font-medium", toneClassForValue(item.changePct))}>
                  {formatSigned(item.changePct, "%")}
                </td>
                <td className={cn(CELL_CLASS, "font-semibold", toneClassForValue(item.returnPct))}>
                  {typeof item.returnPct === "number" ? formatSigned(item.returnPct, "%") : "—"}
                </td>
                <td className={CELL_CLASS}>
                  {item.inSince ? formatMediumDate(item.inSince) : "—"}
                  <span className="block text-[0.8125rem] text-muted-foreground">
                    {formatWeeksHeld(item.inSince, weekEnding)}
                  </span>
                </td>
                <td className={cn(CELL_CLASS, "text-muted-foreground")}>{formatCompactVolume(item.volume)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="mt-2 lg:hidden">
        {visibleItems.map((item) => (
          <li key={`${item.exchange}:${item.symbol}`} className="border-t border-border">
            <button
              type="button"
              onClick={() => handleStockClick(item)}
              className="flex min-h-15 w-full cursor-pointer items-center justify-between gap-3 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="min-w-0">
                <span className="block truncate font-semibold">{item.symbol}</span>
                <span className="block truncate text-[0.8125rem] text-muted-foreground">{item.name}</span>
                <span className="block truncate text-[0.8125rem] text-muted-foreground">
                  {typeof item.returnPct === "number" && (
                    <>
                      <span className={cn("font-semibold tabular-nums", toneClassForValue(item.returnPct))}>
                        {formatSigned(item.returnPct, "%")}
                      </span>{" "}
                      return
                    </>
                  )}
                  {typeof item.returnPct === "number" && item.inSince && ", "}
                  {formatWeeksHeld(item.inSince, weekEnding)}
                </span>
              </span>
              <span className="shrink-0 text-right tabular-nums">
                <span className="block font-medium">{formatStockCurrency(item.close, item.exchange)}</span>
                <span className={cn("block text-[0.8125rem] font-medium", toneClassForValue(item.changePct))}>
                  {formatSigned(item.changePct, "%")} day
                </span>
                <span className="block text-[0.8125rem] text-muted-foreground">
                  Vol {formatCompactVolume(item.volume)}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {filteredItems.length === 0 ? (
        <p className="border-t border-border py-6 text-center text-muted-foreground">{emptyMessage}</p>
      ) : (
        <div className="flex min-h-13 items-center justify-between gap-3 border-t border-border text-[0.9375rem] text-muted-foreground">
          <span>
            Showing {visibleItems.length} of {filteredItems.length} stocks
          </span>
          {filteredItems.length > COLLAPSED_COUNT && (
            <button
              type="button"
              onClick={() => setShowAll((current) => !current)}
              aria-expanded={showAll}
              className="min-h-11 cursor-pointer font-medium text-foreground outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              {showAll ? "Show less" : `Show all ${filteredItems.length}`}
            </button>
          )}
        </div>
      )}

      {preview && previewItem && (
        <StockQuickChartPreview
          stock={{
            symbol: previewItem.symbol,
            name: previewItem.name,
            exchange: previewItem.exchange,
            close: previewItem.close,
            changePct: previewItem.changePct,
            volume: previewItem.volume,
            hasMarketData: true,
          }}
          x={preview.x}
          rowTop={preview.rowTop}
          rowBottom={preview.rowBottom}
        />
      )}
    </section>
  );
}
