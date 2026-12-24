import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrencyValue } from "@/features/currency/lib/currency-formatters";
import { formatMediumDate } from "@/features/dashboard/lib/format-as-of-date";
import { formatStockVolume } from "../lib/stock-detail-copy";
import type { PublicStockSession } from "../types";
import { StockSectionCard } from "./StockSectionCard";
import { LandingSectionHeading } from "@/features/landing/components";

type StockRecentSessionsProps = {
  symbol: string;
  sessions: PublicStockSession[];
  currency: string;
};

export function StockRecentSessions({
  symbol,
  sessions,
  currency,
}: StockRecentSessionsProps) {
  if (sessions.length === 0) return null;

  return (
    <section
      className="landing-section landing-tint relative"
      aria-labelledby="stock-history-heading"
    >
      <div className="landing-container">
        <LandingSectionHeading
          id="stock-history-heading"
          eyebrow="Price history"
          title={["", symbol, " historical prices"]}
          lead="Daily open, high, low, close and volume for the latest sessions."
        />
        <StockSectionCard className="mt-10 overflow-hidden p-0 sm:p-0">
          <Table className="[&_td:first-child]:pl-5 [&_td:last-child]:pr-5 [&_th:first-child]:pl-5 [&_th:last-child]:pr-5">
            <TableHeader className="bg-muted/60">
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Open</TableHead>
                <TableHead className="text-right">High</TableHead>
                <TableHead className="text-right">Low</TableHead>
                <TableHead className="text-right">Close</TableHead>
                <TableHead className="text-right">Volume</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((session) => (
                <TableRow key={session.time}>
                  <TableCell className="whitespace-nowrap font-medium text-foreground">
                    {formatMediumDate(session.time)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs tabular-nums">
                    {formatCurrencyValue(session.open, currency)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs tabular-nums">
                    {formatCurrencyValue(session.high, currency)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs tabular-nums">
                    {formatCurrencyValue(session.low, currency)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs font-semibold tabular-nums text-foreground">
                    {formatCurrencyValue(session.close, currency)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs tabular-nums">
                    {formatStockVolume(session.volume)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </StockSectionCard>
      </div>
    </section>
  );
}
