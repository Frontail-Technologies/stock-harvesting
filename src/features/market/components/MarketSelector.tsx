"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, Search } from "lucide-react";
import { cn } from "@/utils/cn";
import {
  DEFAULT_MARKET_EXCHANGE,
  isEnabledMarketExchange,
  type MarketExchangeCode,
} from "../constants/exchanges";
import { useMarketExchanges } from "../hooks/use-market-exchanges";
import {
  exchangeCountryFlagUri,
  formatExchangeCountryLabel,
} from "../lib/exchange-country-flag";

type MarketSelectorProps = {
  value: MarketExchangeCode;
  onValueChange: (exchange: MarketExchangeCode) => void;
  compact?: boolean;
  className?: string;

  triggerClassName?: string;
  portalClassName?: string;

  showCountryLabel?: boolean;

  autoCorrectUnavailable?: boolean;
};

export function MarketSelector({
  value,
  onValueChange,
  compact = false,
  className,
  triggerClassName,
  portalClassName,
  showCountryLabel = false,
  autoCorrectUnavailable = false,
}: MarketSelectorProps) {
  const { exchanges, isLoading } = useMarketExchanges();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [menuRect, setMenuRect] = useState<{
    top: number;
    left: number;
    width: number;
  } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const visibleExchanges = useMemo(
    () =>
      exchanges.filter((exchange) => isEnabledMarketExchange(exchange.code)),
    [exchanges],
  );

  const selected = visibleExchanges.find((exchange) => exchange.code === value);

  const filteredExchanges = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return visibleExchanges;

    return visibleExchanges.filter(
      (exchange) =>
        exchange.code.toLowerCase().includes(trimmed) ||
        exchange.name.toLowerCase().includes(trimmed) ||
        exchange.country.toLowerCase().includes(trimmed),
    );
  }, [query, visibleExchanges]);

  useEffect(() => {
    if (!autoCorrectUnavailable) {
      if (isEnabledMarketExchange(value)) return;
      onValueChange(DEFAULT_MARKET_EXCHANGE);
      return;
    }

    if (isLoading) return;
    if (visibleExchanges.length === 0) return;
    if (visibleExchanges.some((exchange) => exchange.code === value)) return;
    onValueChange(visibleExchanges[0].code);
  }, [
    autoCorrectUnavailable,
    isLoading,
    onValueChange,
    value,
    visibleExchanges,
  ]);

  useEffect(() => {
    if (!open) return;

    const updateMenuRect = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const margin = 8;
      const viewportWidth = window.innerWidth;
      const isMobile = viewportWidth < 640;

      if (isMobile) {
        setMenuRect({
          top: rect.bottom + 4,
          left: margin,
          width: Math.max(1, viewportWidth - margin * 2),
        });
        return;
      }

      const width = Math.max(rect.width, 260);
      const left = Math.min(rect.left, viewportWidth - width - margin);
      setMenuRect({
        top: rect.bottom + 4,
        left: Math.max(margin, left),
        width,
      });
    };

    updateMenuRect();
    inputRef.current?.focus();
    window.addEventListener("scroll", updateMenuRect, true);
    window.addEventListener("resize", updateMenuRect);
    return () => {
      window.removeEventListener("scroll", updateMenuRect, true);
      window.removeEventListener("resize", updateMenuRect);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        rootRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      )
        return;
      setOpen(false);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  const handleSelect = (code: string) => {
    onValueChange(code);
    setOpen(false);
    setQuery("");
  };

  return (
    <div
      ref={rootRef}
      className={cn("relative", compact ? "w-24" : "w-40", className)}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className={cn(
          "flex w-full items-center justify-between gap-2 rounded-xl border border-border/70 bg-card px-3 text-left text-sm text-foreground outline-none transition-colors hover:border-border hover:bg-muted/40 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 aria-expanded:border-border aria-expanded:bg-muted/40",
          compact ? "h-8 rounded-md px-2 text-xs" : "h-9",
          triggerClassName,
        )}
      >
        {showCountryLabel && selected ? (
          <span className="flex min-w-0 items-center gap-1.5">
            {exchangeCountryFlagUri(selected.country) && (
              // eslint-disable-next-line @next/next/no-img-element -- inline data-URI SVG flag; next/image adds no value and can't optimize a data URI
              <img
                src={exchangeCountryFlagUri(selected.country) ?? undefined}
                alt=""
                aria-hidden="true"
                className="h-3.5 w-5 shrink-0 rounded-xs object-cover"
              />
            )}
            <span className="truncate">
              {formatExchangeCountryLabel(selected)}
            </span>
          </span>
        ) : (
          <span className="truncate">
            {selected
              ? compact
                ? selected.code
                : selected.name
              : isLoading
                ? "..."
                : value}
          </span>
        )}
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      {open && menuRect && typeof document !== "undefined"
        ? createPortal(
            <div
              ref={menuRef}
              style={{
                top: menuRect.top,
                left: menuRect.left,
                width: menuRect.width,
              }}
              className={cn(
                "fixed z-9999 flex max-h-80 flex-col overflow-hidden rounded-2xl bg-popover text-popover-foreground shadow-[0_18px_48px_rgb(0_0_0_/0.12)] ring-1 ring-foreground/8",
                portalClassName,
              )}
            >
              <div className="relative shrink-0 border-b border-border bg-popover p-1.5">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && filteredExchanges[0]) {
                      event.preventDefault();
                      handleSelect(filteredExchanges[0].code);
                    }
                    if (event.key === "Escape") setOpen(false);
                  }}
                  placeholder="Search exchange or country"
                  className="h-8 w-full rounded-md bg-background/55 pl-7 pr-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>

              <div role="listbox" className="flex-1 overflow-y-auto p-1">
                {filteredExchanges.length === 0 ? (
                  <p className="px-2.5 py-4 text-center text-xs text-muted-foreground">
                    No exchanges found.
                  </p>
                ) : (
                  filteredExchanges.map((exchange) => {
                    const isSelected = exchange.code === value;

                    return (
                      <button
                        key={exchange.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelect(exchange.code)}
                        className={cn(
                          "flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-sm transition-colors sm:px-3 sm:py-2",
                          isSelected
                            ? "bg-muted font-medium text-foreground"
                            : "text-popover-foreground hover:bg-muted/60 focus-visible:bg-muted/60",
                        )}
                      >
                        {showCountryLabel ? (
                          <span className="flex min-w-0 items-center gap-2">
                            {exchangeCountryFlagUri(exchange.country) ? (
                              // eslint-disable-next-line @next/next/no-img-element -- inline data-URI SVG flag; next/image adds no value and can't optimize a data URI
                              <img
                                src={
                                  exchangeCountryFlagUri(exchange.country) ??
                                  undefined
                                }
                                alt=""
                                aria-hidden="true"
                                className="h-3.5 w-5 shrink-0 rounded-xs object-cover"
                              />
                            ) : (
                              <span
                                className="h-3.5 w-5 shrink-0 rounded-xs bg-muted"
                                aria-hidden="true"
                              />
                            )}
                            <span className="truncate font-medium">
                              {formatExchangeCountryLabel(exchange)}
                            </span>
                          </span>
                        ) : (
                          <span className="min-w-0">
                            <span className="block truncate font-medium">
                              {exchange.name}
                            </span>
                            <span
                              className={cn(
                                "block truncate text-xs",
                                isSelected
                                  ? "text-primary-foreground/80"
                                  : "text-muted-foreground",
                              )}
                            >
                              {exchange.code} - {exchange.country}
                            </span>
                          </span>
                        )}
                        {isSelected && (
                          <Check
                            className="size-4 shrink-0 text-primary"
                            strokeWidth={2.5}
                          />
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
