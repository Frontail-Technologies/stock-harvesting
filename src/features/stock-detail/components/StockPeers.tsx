import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatCurrencyValue } from "@/features/currency/lib/currency-formatters";
import { getAvatarInitials } from "@/utils/api-client";
import { cn } from "@/utils/cn";
import { formatSignedPct } from "../lib/stock-detail-copy";
import { buildStockPageHref } from "../lib/stock-detail-links";
import type { PublicStockPeer } from "../types";
import { LandingSectionHeading } from "@/features/landing/components";

type StockPeersProps = {
  exchange: string;
  groupLabel: string | null;
  peers: PublicStockPeer[];
  currency: string;
};

export function StockPeers({
  exchange,
  groupLabel,
  peers,
  currency,
}: StockPeersProps) {
  if (peers.length === 0) return null;

  return (
    <section
      className="landing-section relative"
      aria-labelledby="stock-peers-heading"
    >
      <div className="landing-container">
        <LandingSectionHeading
          id="stock-peers-heading"
          eyebrow="Similar stocks"
          title={["Stocks ", "like this one", "."]}
          lead={
            groupLabel
              ? `Other ${groupLabel} stocks on ${exchange}.`
              : undefined
          }
        />
        <ul className="mt-10 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
          {peers.map((peer) => (
            <li key={peer.symbol} className="min-w-0">
              <Link
                href={buildStockPageHref(peer.symbol, exchange)}
                className="group flex items-center gap-3 rounded-2xl border border-landing-border bg-card px-4 py-3.5 transition-colors hover:border-brand-gold focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:outline-none"
              >
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted font-mono text-[0.6875rem] font-semibold text-landing-text-secondary"
                >
                  {getAvatarInitials(peer.name || peer.symbol, peer.symbol)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-foreground">
                    {peer.name || peer.symbol}
                  </span>
                  <span className="block font-mono text-[0.6875rem] text-landing-text-muted">
                    {peer.symbol}
                  </span>
                </span>
                <span className="flex flex-col items-end font-mono tabular-nums">
                  <span className="text-sm font-semibold text-foreground">
                    {formatCurrencyValue(peer.close, currency)}
                  </span>
                  <span
                    className={cn(
                      "text-xs",
                      peer.changePct === null
                        ? "text-landing-text-muted"
                        : peer.changePct >= 0
                          ? "text-brand-green"
                          : "text-brand-red",
                    )}
                  >
                    {formatSignedPct(peer.changePct)}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-landing-text-muted transition-colors group-hover:text-foreground"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
