import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrencyValue } from "@/features/currency/lib/currency-formatters";
import { cn } from "@/utils/cn";
import { changeColorClass } from "@/utils/formatters";
import { formatSignedPct } from "../lib/stock-detail-copy";
import { buildStockPageHref } from "../lib/stock-detail-links";
import type { PublicStockPeer } from "../types";
import { StockSectionCard } from "./StockSectionCard";

type StockPeersProps = {
  exchange: string;
  groupLabel: string | null;
  peers: PublicStockPeer[];
  currency: string;
};

export function StockPeers({ exchange, groupLabel, peers, currency }: StockPeersProps) {
  if (peers.length === 0) return null;

  return (
    <section>
      <h2 className="text-lg font-semibold text-foreground">Similar stocks</h2>
      {groupLabel && <p className="mt-1 text-xs text-muted-foreground">Other {groupLabel} stocks on {exchange}.</p>}
      <StockSectionCard className="mt-4 overflow-x-auto p-0">
        <Table>
          <TableHeader className="bg-foreground/5">
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Change</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {peers.map((peer) => (
              <TableRow key={peer.symbol}>
                <TableCell>
                  <Link
                    href={buildStockPageHref(peer.symbol, exchange)}
                    className="font-medium text-foreground hover:underline"
                  >
                    {peer.name || peer.symbol}
                  </Link>
                  <span className="ml-2 text-xs text-muted-foreground">{peer.symbol}</span>
                </TableCell>
                <TableCell className="text-right tabular-nums">{formatCurrencyValue(peer.close, currency)}</TableCell>
                <TableCell
                  className={cn(
                    "text-right tabular-nums",
                    peer.changePct === null ? "text-muted-foreground" : changeColorClass(peer.changePct >= 0),
                  )}
                >
                  {formatSignedPct(peer.changePct)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </StockSectionCard>
    </section>
  );
}
