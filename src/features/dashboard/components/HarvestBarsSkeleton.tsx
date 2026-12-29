import { cn } from "@/utils/cn";

const ROW_WIDTHS = [100, 88, 76, 70, 64, 58, 52, 46, 42, 38];

export function HarvestBarsSkeleton({ rowCount = 8, className }: { rowCount?: number; className?: string }) {
  return (
    <div role="status" aria-label="Loading" className={cn("animate-pulse", className)}>
      {ROW_WIDTHS.slice(0, rowCount).map((width) => (
        <div key={width} className="flex items-center gap-3 py-[3px]">
          <div className="h-3 w-14 shrink-0 rounded-full bg-muted" />
          <div className="min-w-0 flex-1">
            <div className="h-[25px] rounded-md bg-muted" style={{ width: `${width}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
