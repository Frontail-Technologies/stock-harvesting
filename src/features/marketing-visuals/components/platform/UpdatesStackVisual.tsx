import {
  BarChart3,
  BellRing,
  LayoutGrid,
  Star,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";

const UPDATES: Array<{
  icon: LucideIcon;
  title: string;
  detail: string;
  time: string;
}> = [
  {
    icon: LayoutGrid,
    title: "Sector strength updated",
    detail: "Information Technology leads this week",
    time: "Fri, after close",
  },
  {
    icon: Star,
    title: "6 stocks stood out",
    detail: "Unusual weekly strength in BSE 500",
    time: "Fri, after close",
  },
  {
    icon: BarChart3,
    title: "Backtest ready",
    detail: "SAHYADRI · 16 past weeks",
    time: "Fri, after close",
  },
  {
    icon: BellRing,
    title: "Price alert",
    detail: "NILGIRIINF crossed ₹1,300",
    time: "Mon, 10:42",
  },
];

export function UpdatesStackVisual({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Updates Stock Harvesting prepares for you: sector strength, weekly standouts, backtests and price alerts, with example data"
      className={cn(
        "pointer-events-none flex flex-col gap-3 select-none",
        className,
      )}
    >
      {UPDATES.map((update, index) => (
        <div
          key={update.title}
          className="flex items-center gap-3 rounded-xl border border-border bg-popover px-4 py-3 shadow-lg"
          style={{
            marginLeft: `${index * 6}%`,
            marginRight: `${(UPDATES.length - 1 - index) * 6}%`,
          }}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-gold/15 text-landing-accent-text">
            <update.icon className="size-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-foreground">
              {update.title}
            </span>
            <span className="block truncate text-xs text-muted-foreground">
              {update.detail}
            </span>
          </span>
          <span className="shrink-0 font-mono text-[0.625rem] text-muted-foreground">
            {update.time}
          </span>
        </div>
      ))}
      <span className="self-end text-[0.625rem] font-medium tracking-wide text-muted-foreground/70 uppercase">
        Example data
      </span>
    </div>
  );
}
