import { Info, Maximize2 } from "lucide-react";
import { colorForDashboardLabel } from "@/features/dashboard/lib/dashboard-widget-colors";
import { cn } from "@/utils/cn";
import {
  WIDGET_EXAMPLES,
  type WidgetExample,
} from "../../lib/platform-example-data";

function WidgetCard({ widget }: { widget: WidgetExample }) {
  const max = Math.max(...widget.rows.map((row) => Math.abs(row.value)));

  return (
    <div className="flex min-w-0 flex-col rounded-xl border border-border bg-card px-4 py-3.5 text-card-foreground">
      <div className="flex items-center justify-between gap-2">
        <h3 className="truncate text-sm font-semibold text-foreground">
          {widget.title}
        </h3>
        <div className="flex shrink-0 items-center gap-1 text-muted-foreground">
          <Maximize2 className="size-3.5" />
          <Info className="size-3.5" />
        </div>
      </div>
      <div className="mt-3 flex flex-col gap-1.5">
        {widget.rows.map((row) => {
          const positive = row.value >= 0;
          const width = `${Math.max(6, (Math.abs(row.value) / max) * 100)}%`;
          const color = colorForDashboardLabel(row.label);
          return (
            <div key={row.label} className="flex h-6 items-center gap-2">
              <span
                className={cn(
                  "w-12 shrink-0 text-right text-xs font-semibold tabular-nums",
                  positive ? "text-brand-green" : "text-brand-red",
                )}
              >
                {positive ? "+" : ""}
                {row.value.toFixed(2)}
              </span>
              <div className="flex h-5 min-w-0 flex-1 items-stretch">
                <div className="relative min-w-0 flex-1">
                  {!positive && (
                    <div
                      className="absolute inset-y-0 right-0 flex items-center justify-end"
                      style={{ width }}
                    >
                      <span
                        className="absolute inset-0 rounded-sm"
                        style={{ backgroundColor: color }}
                      />
                      <span className="relative truncate px-1 text-[0.6875rem] font-medium text-foreground">
                        {row.label}
                      </span>
                    </div>
                  )}
                </div>
                <div className="w-px shrink-0 bg-border" />
                <div className="relative min-w-0 flex-1">
                  {positive && (
                    <div
                      className="absolute inset-y-0 left-0 flex items-center"
                      style={{ width }}
                    >
                      <span
                        className="absolute inset-0 rounded-sm"
                        style={{ backgroundColor: color }}
                      />
                      <span className="relative truncate px-1 text-[0.6875rem] font-medium text-foreground">
                        {row.label}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PlatformWidgetsVisual({
  count = 4,
  className,
}: {
  count?: number;
  className?: string;
}) {
  const widgets = WIDGET_EXAMPLES.slice(0, count);
  return (
    <div
      role="img"
      aria-label="Stock Harvesting dashboard widgets ranking indices, sectors, industries and stocks by 55-day change, with example data"
      className={cn(
        "pointer-events-none grid gap-4 select-none",
        count >= 4
          ? "sm:grid-cols-2 xl:grid-cols-4"
          : count > 1
            ? "sm:grid-cols-2"
            : "",
        className,
      )}
    >
      {widgets.map((widget) => (
        <WidgetCard key={widget.title} widget={widget} />
      ))}
    </div>
  );
}
