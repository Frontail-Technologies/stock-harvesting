"use client";

import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Spinner } from "@/components/ui/spinner";
import { isEnabledMarketExchange, useMarketExchanges } from "@/features/market";
import type { Stock } from "@/types/market";
import { useGlobalStockSearch } from "../hooks/use-global-stock-search";
import { useSearchKeyboardNav } from "../hooks/use-search-keyboard-nav";
import { stockKey, useSearchSuggestions } from "../hooks/use-search-suggestions";
import { useStockDestination } from "../hooks/use-stock-destination";
import { useRecentStocksStore } from "../stores/recent-stocks-store";
import { SearchStockRow } from "./SearchStockRow";

const LIST_ID = "global-search-modal-results";
const SEARCH_COUNTRY = "India";

function SingleFilter({ label, value }: { label: string; value: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`${label}: ${value}`}
        className="flex h-11 cursor-pointer items-center gap-2 rounded-[10px] border border-border px-3.5 font-medium outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-expanded:bg-muted"
      >
        {value}
        <ChevronDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="harvest-surface min-w-32">
        <DropdownMenuItem className="gap-2">
          <Check className="size-3.5" />
          {value}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SectionLabel({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex min-h-9 items-center justify-between px-5 text-[0.8125rem] text-muted-foreground">
      <span>{children}</span>
      {action}
    </div>
  );
}

export function GlobalSearchPanel({ onClose }: { onClose: () => void }) {
  const search = useGlobalStockSearch();
  const { recent, movers, harvestSectors, segmentName } = useSearchSuggestions();
  const addRecentStock = useRecentStocksStore((state) => state.addRecentStock);
  const clearRecentStocks = useRecentStocksStore((state) => state.clearRecentStocks);
  const goToStock = useStockDestination();
  const { exchanges } = useMarketExchanges();
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = useMemo(() => [...recent, ...movers], [recent, movers]);
  const visibleStocks = search.hasQuery ? search.results : suggestions;

  const handleSelect = (stock: Stock) => {
    addRecentStock(stock);
    onClose();
    goToStock(stock);
  };

  const { highlightedIndex, setHighlightedIndex, handleKeyDown } = useSearchKeyboardNav(
    visibleStocks,
    handleSelect,
    onClose,
  );

  useEffect(() => {
    const id = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    document
      .getElementById(`${LIST_ID}-option-${highlightedIndex}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [highlightedIndex]);

  const countryExchanges = useMemo(
    () =>
      exchanges.filter(
        (exchange) => exchange.country === SEARCH_COUNTRY && isEnabledMarketExchange(exchange.code),
      ),
    [exchanges],
  );

  useEffect(() => {
    if (countryExchanges.length === 0) return;
    if (countryExchanges.some((exchange) => exchange.code === search.exchange)) return;
    search.setExchange(countryExchanges[0].code);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only re-run when the available exchange list itself changes, not on every search.exchange/setExchange identity change
  }, [countryExchanges]);

  const renderRow = (stock: Stock, index: number) => (
    <SearchStockRow
      key={stockKey(stock)}
      id={`${LIST_ID}-option-${index}`}
      stock={stock}
      sector={harvestSectors.get(stockKey(stock)) ?? null}
      inHarvest={harvestSectors.has(stockKey(stock))}
      active={index === highlightedIndex}
      exchanges={exchanges}
      onHighlight={() => setHighlightedIndex(index)}
      onSelect={() => handleSelect(stock)}
    />
  );

  const renderResults = () => {
    if (search.isLoading) {
      return (
        <div className="flex justify-center py-10">
          <Spinner size="sm" />
          <span className="sr-only">Searching</span>
        </div>
      );
    }
    if (search.isError) {
      return <p className="px-5 py-10 text-center text-muted-foreground">Couldn&apos;t load results. Try again.</p>;
    }
    if (search.results.length === 0) {
      return (
        <div className="px-5 py-10 text-center">
          <p className="font-medium wrap-anywhere">No stock matches &ldquo;{search.query.trim()}&rdquo;</p>
          <p className="mt-1 text-sm text-muted-foreground">Check the spelling, or try the company name.</p>
        </div>
      );
    }
    return search.results.map(renderRow);
  };

  const renderSuggestions = () => {
    if (suggestions.length === 0) {
      return (
        <p className="px-5 py-10 text-center text-muted-foreground">
          Type at least 2 letters of a symbol or company name.
        </p>
      );
    }
    return (
      <>
        {recent.length > 0 && (
          <>
            <SectionLabel
              action={
                <button
                  type="button"
                  onClick={() => {
                    clearRecentStocks();
                    inputRef.current?.focus();
                  }}
                  className="-mr-2 min-h-9 cursor-pointer px-2 font-medium text-foreground hover:underline"
                >
                  Clear
                </button>
              }
            >
              Recent
            </SectionLabel>
            {recent.map(renderRow)}
          </>
        )}
        {movers.length > 0 && (
          <div className={recent.length > 0 ? "mt-1.5 border-t border-border pt-1.5" : undefined}>
            <SectionLabel>In harvest, biggest day moves{segmentName && ` in ${segmentName}`}</SectionLabel>
            {movers.map((stock, index) => renderRow(stock, recent.length + index))}
          </div>
        )}
      </>
    );
  };

  return (
    <>
      <div className="flex shrink-0 items-center gap-3 px-3 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-2 pl-5 sm:pt-3">
        <Search className="size-5 shrink-0" />
        <input
          ref={inputRef}
          value={search.query}
          onChange={(event) => search.setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Symbol or company"
          aria-label="Search stocks"
          role="combobox"
          aria-expanded={visibleStocks.length > 0}
          aria-controls={LIST_ID}
          aria-activedescendant={
            visibleStocks.length > 0 ? `${LIST_ID}-option-${highlightedIndex}` : undefined
          }
          autoComplete="off"
          spellCheck={false}
          className="h-11 w-full min-w-0 bg-transparent text-lg outline-none placeholder:text-muted-foreground"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close search"
          className="flex h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-muted px-3 text-[0.9375rem] font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="size-5 sm:hidden" />
          <span className="hidden sm:inline">Esc</span>
        </button>
      </div>

      <div className="flex shrink-0 gap-2 border-b border-border px-5 pb-3">
        <SingleFilter label="Country" value={SEARCH_COUNTRY} />
        <SingleFilter label="Type" value="Stocks" />
      </div>

      <div
        id={LIST_ID}
        role="listbox"
        aria-label="Stocks"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
      >
        {search.hasQuery ? renderResults() : renderSuggestions()}
      </div>
    </>
  );
}
