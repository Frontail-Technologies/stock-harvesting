import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/utils/cn";
import { PlatformWidgetsVisual } from "./PlatformWidgetsVisual";

const SEGMENTS = [
  { code: "BSE", name: "Whole BSE" },
  { code: "500", name: "BSE 500", active: true },
  { code: "100", name: "BSE 100" },
  { code: "IT", name: "BSE IT" },
  { code: "HC", name: "BSE Healthcare" },
  { code: "CG", name: "BSE Capital Goods" },
];

function SelectBox({
  label,
  badge,
  value,
  open,
}: {
  label: string;
  badge: string;
  value: string;
  open?: boolean;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <span
        className={cn(
          "flex h-9 items-center gap-1.5 rounded-md border bg-background px-2 text-xs font-medium",
          open
            ? "border-brand-gold/70 ring-2 ring-brand-gold/20"
            : "border-input",
        )}
      >
        <span className="flex size-5 items-center justify-center rounded-[4px] bg-muted text-[9px] font-bold text-muted-foreground uppercase">
          {badge}
        </span>
        <span className="flex-1 truncate">{value}</span>
        <ChevronDown className="size-3.5 text-muted-foreground" />
      </span>
    </div>
  );
}

export function PlatformSegmentVisual({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="The dashboard segment picker open over the Harvest widgets, with BSE 500 selected, with example data"
      className={cn(
        "pointer-events-none flex flex-col gap-4 select-none",
        className,
      )}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-2xl font-semibold tracking-tight text-foreground">
            Dashboard
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Analysis week: 11 Dec 2026
          </p>
        </div>
      </div>
      <div className="relative">
        <div className="flex gap-3">
          <SelectBox label="Country" badge="IN" value="India" />
          <SelectBox label="Segment" badge="500" value="BSE 500" open />
        </div>
        <div className="absolute top-full right-0 left-[calc(50%+0.375rem)] z-10 mt-1.5 rounded-lg border border-border bg-popover p-1 shadow-xl">
          {SEGMENTS.map((segment) => (
            <div
              key={segment.code}
              className={cn(
                "flex items-center gap-2 rounded-md px-2 py-1.5 text-xs",
                segment.active
                  ? "bg-muted font-semibold text-foreground"
                  : "text-foreground/80",
              )}
            >
              {segment.active ? (
                <Check className="size-3.5 text-brand-gold" />
              ) : (
                <span className="size-3.5" />
              )}
              <span className="flex size-5 items-center justify-center rounded-[4px] bg-muted text-[9px] font-bold text-muted-foreground uppercase">
                {segment.code}
              </span>
              {segment.name}
            </div>
          ))}
        </div>
      </div>
      <PlatformWidgetsVisual count={2} className="grid-cols-2 opacity-70" />
    </div>
  );
}
