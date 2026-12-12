"use client";

import Link from "next/link";
import type { Stock } from "@/types/market";
import { ChevronDown, LogIn, Maximize, Minimize } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { useCurrency } from "@/features/currency";
import { GlobalSearchNavbarField } from "@/features/global-search/components/GlobalSearchNavbarField";
import { ScannerPriceAlertMenu } from "@/features/price-alerts";
import { ThemeToggle } from "@/features/theme";
import { cn } from "@/utils/cn";
import {
  SCANNER_LOOKBACK_OPTIONS,
  type ScannerChartType,
  type ScannerLookbackMultiplier,
  type Timeframe,
} from "../types";
import { useScannerUiStore } from "../stores/scanner-ui-store";
import { ChartDataThroughLabel } from "./ChartDataThroughLabel";
import { ChartRefreshButton } from "./ChartRefreshButton";
import { ChartSnapshotMenu } from "./ChartSnapshotMenu";
import { ChartTypeSelector } from "./ChartTypeSelector";
import { ScannerAccountMenu } from "./ScannerAccountMenu";
import { ScannerIconButton } from "./ScannerIconButton";
import { ScannerWatchlistToggle } from "./ScannerWatchlistToggle";
import { ShareMenu } from "./ShareMenu";
import { TimeframeSelector } from "./TimeframeSelector";

const SCANNER_GHOST_TRIGGER_CLASS =
  "border-transparent bg-transparent hover:bg-muted hover:border-transparent";

function ChartFullscreenButton() {
  const fullscreen = useScannerUiStore((state) => state.chartFocusMode);
  const setFullscreen = useScannerUiStore((state) => state.setChartFocusMode);

  return (
    <ScannerIconButton
      label={fullscreen ? "Exit full screen" : "Full screen chart"}
      icon={fullscreen ? Minimize : Maximize}
      active={fullscreen}
      onClick={() => setFullscreen(!fullscreen)}
    />
  );
}

type TopToolbarProps = {
  stock: Stock;
  chartType: ScannerChartType;
  timeframe: Timeframe;
  lookbackMultiplier: ScannerLookbackMultiplier;
  signedIn: boolean;
  onChartTypeChange: (chartType: ScannerChartType) => void;
  onTimeframeChange: (timeframe: Timeframe) => void;
  onLookbackMultiplierChange: (value: ScannerLookbackMultiplier) => void;
};

function GuestLoginButton() {
  return (
    <Link href="/login" className={cn(buttonVariants({ variant: "default", size: "sm" }), "h-8 shrink-0 gap-1.5")}>
      <LogIn className="size-3.5" />
      Log in
    </Link>
  );
}

function LookbackDropdown({
  lookbackMultiplier,
  onLookbackMultiplierChange,
  className,
  align = "start",
}: {
  lookbackMultiplier: ScannerLookbackMultiplier;
  onLookbackMultiplierChange: (value: ScannerLookbackMultiplier) => void;
  className?: string;
  align?: "start" | "center" | "end";
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-foreground outline-none transition-colors hover:bg-muted aria-expanded:bg-muted focus-visible:ring-2 focus-visible:ring-primary/60",
          className,
        )}
      >
        <span>{lookbackMultiplier}</span>
        <ChevronDown className="size-3 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={align}
        className="scanner-portal w-14 min-w-14 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-2xl"
      >
        {SCANNER_LOOKBACK_OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => onLookbackMultiplierChange(option.value)}
            className={cn(
              "flex h-8 cursor-pointer items-center justify-center rounded-md px-1 text-sm font-medium text-muted-foreground focus:bg-muted focus:text-foreground",
              option.value === lookbackMultiplier &&
                "bg-primary text-primary-foreground focus:bg-primary focus:text-primary-foreground",
            )}
          >
            <span>{option.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileStockStrip({ stock }: { stock: Stock }) {
  const { formatStockCurrency } = useCurrency();
  if (!stock.symbol || !stock.hasMarketData) return null;

  const isPositive = (stock.changePct ?? 0) >= 0;

  return (
    <div className="flex flex-col gap-0.5 px-1.5 py-1 sm:hidden">
      <span className="text-xs font-semibold text-foreground">
        {stock.symbol} <span className="font-normal text-muted-foreground">· {stock.exchange}</span>
      </span>
      <span className="flex items-center gap-2 text-xs tabular-nums">
        <span className="font-semibold text-foreground">{formatStockCurrency(stock.close, stock.exchange)}</span>
        {stock.changePct !== null && (
          <span className={isPositive ? "text-success" : "text-danger"}>
            {isPositive ? "+" : ""}
            {stock.changePct.toFixed(2)}%
          </span>
        )}
      </span>
    </div>
  );
}

export function TopToolbar({
  stock,
  chartType,
  timeframe,
  lookbackMultiplier,
  signedIn,
  onChartTypeChange,
  onTimeframeChange,
  onLookbackMultiplierChange,
}: TopToolbarProps) {

  const hasStock = Boolean(stock.symbol);
  return (
    <div className="flex shrink-0 flex-col overflow-hidden rounded-[3px] border-b border-border/60 bg-background sm:min-h-10 sm:flex-row sm:items-center sm:gap-2 sm:px-2 sm:py-1">

      <div className="flex h-11 items-center gap-1.5 px-2 sm:hidden">
        <div className="min-w-0 flex-1">
          <GlobalSearchNavbarField className="h-8" />
        </div>
        {signedIn && <ScannerWatchlistToggle />}
        {signedIn && (
          <ScannerPriceAlertMenu
            key={`${stock.exchange}:${stock.symbol}`}
            stock={stock}
            disabled={!hasStock}
          />
        )}
        <ChartFullscreenButton />
        {signedIn ? <ScannerAccountMenu /> : <GuestLoginButton />}
      </div>

      <MobileStockStrip stock={stock} />

      <div className="flex h-10 items-center gap-1 border-t border-border/40 px-1 sm:hidden">
        <TimeframeSelector value={timeframe} onChange={onTimeframeChange} />
        <div className="min-w-0 flex-1" aria-hidden />
        {signedIn && (
          <LookbackDropdown
            lookbackMultiplier={lookbackMultiplier}
            onLookbackMultiplierChange={onLookbackMultiplierChange}
            className="h-8 bg-muted/50 px-2"
            align="end"
          />
        )}
        <ThemeToggle
          className={SCANNER_GHOST_TRIGGER_CLASS}
          tooltipPortalClassName="scanner-portal"
        />
      </div>

      <div className="hidden items-center gap-1.5 sm:flex">
        <ChartTypeSelector value={chartType} onChange={onChartTypeChange} />
        <TimeframeSelector value={timeframe} onChange={onTimeframeChange} />
        {signedIn && (
          <>
            <Separator orientation="vertical" className="mx-1 h-5 bg-border/50" />
            <LookbackDropdown
              lookbackMultiplier={lookbackMultiplier}
              onLookbackMultiplierChange={onLookbackMultiplierChange}
            />
          </>
        )}
      </div>

      <div className="hidden min-w-0 flex-1 items-center justify-end gap-1.5 sm:flex">
        {hasStock && (
          <>
            <ChartDataThroughLabel symbol={stock.symbol} exchange={stock.exchange} timeframe={timeframe} />
            {signedIn && <ChartRefreshButton symbol={stock.symbol} exchange={stock.exchange} />}
            <Separator orientation="vertical" className="mx-0.5 h-5 bg-border/50" />
          </>
        )}

        <div className="flex shrink-0 items-center gap-1.5">
          <ChartSnapshotMenu stock={stock} disabled={!hasStock} />
          <ShareMenu stock={stock} disabled={!hasStock} />
        </div>

        <Separator orientation="vertical" className="mx-0.5 h-5 bg-border/50" />

        <div className="flex shrink-0 items-center gap-1.5">
          {signedIn && <ScannerWatchlistToggle />}
          {signedIn && (
            <ScannerPriceAlertMenu
              key={`${stock.exchange}:${stock.symbol}`}
              stock={stock}
              disabled={!hasStock}
            />
          )}
          <ChartFullscreenButton />
          <ThemeToggle
            className={SCANNER_GHOST_TRIGGER_CLASS}
            tooltipPortalClassName="scanner-portal"
          />
        </div>

        <Separator orientation="vertical" className="mx-0.5 h-5 bg-border/50" />

        <div className="flex min-w-0 items-center gap-1.5">
          <div className="w-40 max-w-[30vw] md:w-56 lg:w-72">
            <GlobalSearchNavbarField />
          </div>
          {signedIn ? <ScannerAccountMenu /> : <GuestLoginButton />}
        </div>
      </div>
    </div>
  );
}
