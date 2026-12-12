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

type StockRecentSessionsProps = {
  symbol: string;
  sessions: PublicStockSession[];
  currency: string;
};

export function StockRecentSessions({ symbol, sessions, currency }: StockRecentSessionsProps) {
  if (sessions.length === 0) return null;

  return (
    <section>
      <h2 className="text-lg font-semibold text-foreground">{symbol} historical prices</h2>
      <p className="mt-1 text-xs text-muted-foreground">Daily open, high, low, close and volume for the latest sessions.</p>
      <StockSectionCard className="mt-4 overflow-x-auto p-0">
        <Table>
          <TableHeader className="bg-foreground/5">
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
                <TableCell className="text-right tabular-nums">{formatCurrencyValue(session.open, currency)}</TableCell>
                <TableCell className="text-right tabular-nums">{formatCurrencyValue(session.high, currency)}</TableCell>
                <TableCell className="text-right tabular-nums">{formatCurrencyValue(session.low, currency)}</TableCell>
                <TableCell className="text-right font-medium tabular-nums text-foreground">
                  {formatCurrencyValue(session.close, currency)}
                </TableCell>
                <TableCell className="text-right tabular-nums">{formatStockVolume(session.volume)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </StockSectionCard>
    </section>
  );
}
