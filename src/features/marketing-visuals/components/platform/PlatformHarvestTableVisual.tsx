import { ArrowDown, ArrowUpDown, Download, Search } from "lucide-react";
import { formatCurrencyValue } from "@/features/currency/lib/currency-formatters";
import { cn } from "@/utils/cn";
import { HARVEST_EXAMPLE_ROWS } from "../../lib/platform-example-data";

const COLUMNS = [
  "Symbol",
  "Stock Name",
  "Close",
  "% Change",
  "Return",
  "In Since",
  "Volume",
];

const COMPACT_HIDDEN = new Set(["Stock Name", "In Since", "Volume"]);
const WIDE_ONLY = new Set(["Stock Name", "In Since", "Volume"]);

export function PlatformHarvestTableVisual({
  rows = 6,
  compact = false,
  className,
}: {
  rows?: number;
  compact?: boolean;
  className?: string;
}) {
  const columnClass = (column: string) =>
    compact && COMPACT_HIDDEN.has(column)
      ? "hidden"
      : WIDE_ONLY.has(column)
        ? "hidden lg:table-cell"
        : undefined;

  return (
    <section
      role="img"
      aria-label="The Harvest Results table listing the stocks that qualified this week, with example data"
      className={cn(
        "pointer-events-none relative flex flex-col gap-4 rounded-xl border border-border bg-card p-4 select-none",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-foreground">
            Harvest Results
          </h2>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
            <span>Qualified stocks for this segment</span>
            <span className="font-medium text-foreground">
              Analysis week: 11 Dec 2026
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-0.5 rounded-lg border border-border bg-muted/40 p-0.5">
            {["1x", "3x", "5x"].map((option) => (
              <span
                key={option}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-semibold",
                  option === "5x"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground",
                )}
              >
                {option}
              </span>
            ))}
          </div>
          <div
            className={cn(
              "hidden h-9 w-44 items-center gap-2 rounded-md border border-input bg-background px-2.5 text-xs text-muted-foreground",
              !compact && "md:flex",
            )}
          >
            <Search className="size-3.5" />
            Search symbol or name
          </div>
          <span className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium text-foreground">
            <Download className="size-3.5" />
            Export
          </span>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg">
        <table
          className={cn(
            "w-full whitespace-nowrap",
            compact ? "text-xs [&_td]:px-2 [&_th]:px-2" : "text-sm",
          )}
        >
          <thead className="bg-foreground/5">
            <tr>
              <th className="h-9 w-12 px-3 text-right text-xs font-semibold text-muted-foreground">
                Sr.
              </th>
              {COLUMNS.map((column, index) => (
                <th
                  key={column}
                  className={cn(
                    "h-9 px-3 text-xs font-semibold text-muted-foreground",
                    index < 2 ? "text-left" : "text-right",
                    columnClass(column),
                  )}
                >
                  <span className="inline-flex items-center gap-1">
                    {column === "% Change" ? (
                      <ArrowDown className="size-3 text-foreground" />
                    ) : (
                      <ArrowUpDown className="size-3 opacity-40" />
                    )}
                    <span
                      className={
                        column === "% Change" ? "text-foreground" : undefined
                      }
                    >
                      {column}
                    </span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HARVEST_EXAMPLE_ROWS.slice(0, rows).map((row, index) => (
              <tr
                key={row.symbol}
                className="border-b border-border/60 last:border-0"
              >
                <td className="h-11 px-3 text-right text-xs text-muted-foreground tabular-nums">
                  {index + 1}
                </td>
                <td className="px-3 font-semibold text-foreground">
                  {row.symbol}
                </td>
                <td
                  className={cn(
                    "px-3 text-muted-foreground",
                    columnClass("Stock Name"),
                  )}
                >
                  {row.name}
                </td>
                <td className="px-3 text-right tabular-nums">
                  {formatCurrencyValue(row.close, "INR")}
                </td>
                <td className="px-3 text-right font-medium text-brand-green tabular-nums">
                  +{row.changePct.toFixed(2)}%
                </td>
                <td className="px-3 text-right font-medium text-brand-green tabular-nums">
                  +{row.returnPct.toFixed(1)}%
                </td>
                <td
                  className={cn(
                    "px-3 text-right text-muted-foreground tabular-nums",
                    columnClass("In Since"),
                  )}
                >
                  {row.inSince}
                </td>
                <td
                  className={cn(
                    "px-3 text-right text-muted-foreground tabular-nums",
                    columnClass("Volume"),
                  )}
                >
                  {row.volume}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="pt-2 text-right text-[0.625rem] font-medium tracking-wide text-muted-foreground/70 uppercase">
          Example data
        </p>
      </div>
    </section>
  );
}
