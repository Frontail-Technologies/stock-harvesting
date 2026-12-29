"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Select } from "@/components/ui/select";
import { MobileTopBar } from "@/features/layout";
import {
  useCollectionWeeklyStrongStocks,
  useMarketCollections,
  type MarketCollection,
} from "@/features/market-collections";
import {
  DEFAULT_SCANNER_LOOKBACK,
  SCANNER_LOOKBACK_OPTIONS,
  type ScannerLookbackMultiplier,
} from "@/features/scanner/types";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { cn } from "@/utils/cn";
import { getCountryDisplay } from "../constants/dashboard-countries";
import { formatMediumDate } from "../lib/format-as-of-date";
import { DashboardEmptyIllustration } from "./DashboardEmptyIllustration";
import { DashboardSegmentContent } from "./DashboardSegmentContent";
import { HarvestListsSkeleton } from "./HarvestLists";

const SELECT_TRIGGER_CLASS =
  "h-11 rounded-[10px] bg-card px-3 text-[0.9375rem] font-medium dark:bg-card";
const MOBILE_BAR_SELECT_CLASS =
  "h-11 gap-1 rounded-[10px] border-0 bg-transparent px-1.5 text-base font-semibold dark:bg-transparent";

export function DashboardPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const [isManualRefresh, setIsManualRefresh] = useState(false);

  const countryParam = searchParams.get("country");
  const segmentParam = searchParams.get("segment");

  const collectionsQuery = useMarketCollections({});
  const allCollections = collectionsQuery.collections;

  const [lookback, setLookback] = useState<ScannerLookbackMultiplier>(DEFAULT_SCANNER_LOOKBACK);

  const availableCountryCodes = [
    ...new Set(allCollections.map((c) => c.countryCode)),
  ].sort();
  const countryCode =
    (countryParam && availableCountryCodes.includes(countryParam)
      ? countryParam
      : null) ??
    availableCountryCodes[0] ??
    null;

  const collections = countryCode
    ? allCollections.filter(
        (collection) => collection.countryCode === countryCode,
      )
    : ([] as MarketCollection[]);

  const requestedSegment = segmentParam
    ? collections.find((collection) => collection.code === segmentParam)
    : undefined;
  const effectiveSegment = requestedSegment ?? collections[0] ?? null;

  const { weekEnding } = useCollectionWeeklyStrongStocks({
    code: effectiveSegment?.code ?? "",
    lookback,
  });

  const updateParams = (next: { country: string; segment?: string }) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("country", next.country);
    if (next.segment) {
      params.set("segment", next.segment);
    } else {
      params.delete("segment");
    }
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    if (collectionsQuery.isLoading || !countryCode) return;
    if (
      countryParam === countryCode &&
      segmentParam === (effectiveSegment?.code ?? null)
    ) {
      return;
    }
    updateParams({ country: countryCode, segment: effectiveSegment?.code });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only re-sync when the resolved identity actually changes, not on every params/router identity change
  }, [
    collectionsQuery.isLoading,
    countryCode,
    effectiveSegment?.code,
    countryParam,
    segmentParam,
  ]);

  const handleCountryChange = (nextCode: string) => {
    updateParams({ country: nextCode });
  };

  const handleSegmentChange = (nextCode: string) => {
    if (!countryCode) return;
    updateParams({ country: countryCode, segment: nextCode });
  };

  const refreshedAtLabel = collectionsQuery.dataUpdatedAt
    ? new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(collectionsQuery.dataUpdatedAt)
    : null;

  const handleRefresh = async () => {
    setIsManualRefresh(true);
    try {
      await Promise.all([
        collectionsQuery.refetch(),
        queryClient.invalidateQueries({ queryKey: ["market-collections"] }),
        queryClient.invalidateQueries({ queryKey: ["weekly-strong-backtest"] }),
        queryClient.invalidateQueries({ queryKey: ["market-data", "index-relative-strength"] }),
      ]);
    } finally {
      setIsManualRefresh(false);
    }
  };

  const isRefreshing = isManualRefresh || collectionsQuery.isFetching;

  const weekEndingLabel = formatMediumDate(weekEnding);

  const segmentOptions = collections.map((collection) => ({
    value: collection.code,
    label: collection.name,
  }));
  const countryOptions = availableCountryCodes.map((code) => ({
    value: code,
    label: getCountryDisplay(code).label,
  }));
  const lookbackOptions = SCANNER_LOOKBACK_OPTIONS.map((option) => ({
    value: option.value,
    label: option.label,
  }));
  const segmentPlaceholder = collectionsQuery.isLoading ? "Loading..." : "Select a segment";
  const isSegmentDisabled = collectionsQuery.isLoading || collections.length === 0;

  return (
    <>
      <div className="sticky top-0 z-30 -mx-3 md:hidden">
        <MobileTopBar>
          <Select
            ariaLabel="Segment"
            value={effectiveSegment?.code ?? ""}
            onValueChange={handleSegmentChange}
            disabled={isSegmentDisabled}
            placeholder={segmentPlaceholder}
            options={segmentOptions}
            className="max-w-44 min-w-0 flex-1"
            triggerClassName={MOBILE_BAR_SELECT_CLASS}
          />
          <Select
            ariaLabel="Lookback"
            value={lookback}
            onValueChange={(value) => setLookback(value as ScannerLookbackMultiplier)}
            options={lookbackOptions}
            className="shrink-0"
            triggerClassName={cn(MOBILE_BAR_SELECT_CLASS, "w-15")}
          />
        </MobileTopBar>
      </div>

      <div className="flex flex-col gap-3 md:gap-5">
        <div className="flex items-center justify-between gap-3 md:flex-wrap md:items-end md:gap-x-6 md:gap-y-3.5">
          <div className="min-w-0">
            <h1 className="text-[1.875rem] leading-tight font-semibold tracking-tight text-foreground max-md:sr-only">
              Dashboard
            </h1>
            <p className="text-[0.8125rem] text-muted-foreground max-md:pl-1 md:mt-1 md:text-[0.9375rem]">
              {weekEndingLabel && `Week ending ${weekEndingLabel}. `}
              {refreshedAtLabel && (
                <span className="max-md:hidden">Last refreshed {refreshedAtLabel}.</span>
              )}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 md:flex-wrap">
            {countryOptions.length > 0 && (
              <Select
                ariaLabel="Country"
                value={countryCode ?? ""}
                onValueChange={handleCountryChange}
                options={countryOptions}
                className={cn(countryOptions.length === 1 && "max-md:hidden")}
                triggerClassName={cn(SELECT_TRIGGER_CLASS, "min-w-24")}
              />
            )}
            <Select
              ariaLabel="Segment"
              value={effectiveSegment?.code ?? ""}
              onValueChange={handleSegmentChange}
              disabled={isSegmentDisabled}
              placeholder={segmentPlaceholder}
              options={segmentOptions}
              className="max-md:hidden"
              triggerClassName={cn(SELECT_TRIGGER_CLASS, "w-46")}
            />
            <SegmentedControl
              label="Lookback"
              value={lookback}
              options={lookbackOptions}
              onValueChange={setLookback}
              className="border border-border p-0.5 max-md:hidden"
            />
            <Button
              variant="outline"
              className="h-11 min-w-11 gap-2 rounded-[10px] bg-card px-3 text-[0.9375rem] font-medium max-md:border-0 max-md:bg-transparent md:px-4 dark:bg-card"
              disabled={isRefreshing}
              onClick={() => void handleRefresh()}
              aria-label={isRefreshing ? "Refreshing dashboard" : "Refresh dashboard"}
            >
              <RefreshCw className={cn("size-4", isRefreshing && "animate-spin")} />
              <span className="max-md:hidden">Refresh</span>
            </Button>
          </div>
        </div>

        {collectionsQuery.isLoading ? (
          <HarvestListsSkeleton />
        ) : collectionsQuery.isError ? (
          <div className="rounded-[18px] bg-card p-10 text-center text-sm text-muted-foreground">
            Couldn&apos;t load your segments. Use Refresh to try again.
          </div>
        ) : collections.length === 0 ? (
          <div className="rounded-[18px] bg-card">
            <EmptyState
              illustration={<DashboardEmptyIllustration />}
              title="No segments available for this market."
            />
          </div>
        ) : effectiveSegment ? (
          <DashboardSegmentContent
            key={effectiveSegment.code}
            code={effectiveSegment.code}
            exchange={effectiveSegment.exchange}
            memberCount={effectiveSegment.memberCount}
            lookback={lookback}
          />
        ) : null}
      </div>
    </>
  );
}
