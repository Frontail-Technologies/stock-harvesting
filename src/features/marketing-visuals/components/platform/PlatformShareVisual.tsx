import { Check, Download, FileImage, Link2, Share2 } from "lucide-react";
import { cn } from "@/utils/cn";
import { buildExampleCandles } from "../../lib/example-candles";

const THUMB_WIDTH = 240;
const THUMB_HEIGHT = 120;
const THUMB_CANDLES = buildExampleCandles(36, 21, 0.5);

function SnapshotThumbnail() {
  const highs = THUMB_CANDLES.map((candle) => candle.high);
  const lows = THUMB_CANDLES.map((candle) => candle.low);
  const max = Math.max(...highs);
  const min = Math.min(...lows);
  const y = (value: number) =>
    8 + ((max - value) / (max - min)) * (THUMB_HEIGHT - 16);
  const step = THUMB_WIDTH / THUMB_CANDLES.length;

  return (
    <svg
      viewBox={`0 0 ${THUMB_WIDTH} ${THUMB_HEIGHT}`}
      className="block h-28 w-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <rect
        x={step * 24}
        y={0}
        width={step * 8}
        height={THUMB_HEIGHT}
        fill="var(--marketing-scan-band)"
      />
      {THUMB_CANDLES.map((candle, index) => {
        const up = candle.close >= candle.open;
        const color = up ? "var(--brand-green)" : "var(--brand-red)";
        const x = index * step + step / 2;
        return (
          <g key={index}>
            <line
              x1={x}
              x2={x}
              y1={y(candle.high)}
              y2={y(candle.low)}
              stroke={color}
              strokeWidth={0.8}
            />
            <rect
              x={x - step * 0.3}
              y={y(Math.max(candle.open, candle.close))}
              width={step * 0.6}
              height={Math.max(1, Math.abs(y(candle.open) - y(candle.close)))}
              fill={color}
            />
          </g>
        );
      })}
    </svg>
  );
}

export function PlatformShareVisual({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Sharing a chart: a downloaded snapshot image and a copied link, with example data"
      className={cn(
        "pointer-events-none grid gap-4 select-none sm:grid-cols-[1.1fr_1fr]",
        className,
      )}
    >
      <div className="rounded-xl border border-border bg-card p-3 shadow-lg">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-semibold text-foreground">NILGIRIINF · 1W</span>
          <span className="text-muted-foreground">BSE</span>
        </div>
        <div className="overflow-hidden rounded-md bg-background p-2">
          <SnapshotThumbnail />
        </div>
        <div className="mt-2 flex items-center gap-2 text-[0.6875rem] text-muted-foreground">
          <FileImage className="size-3.5" />
          northwind-1w.png
          <span className="ml-auto flex items-center gap-1 font-semibold text-landing-accent-text">
            <Download className="size-3" />
            Saved
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="rounded-xl border border-border bg-popover p-3 shadow-lg">
          <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
            <Share2 className="size-3.5 text-landing-accent-text" />
            Share this view
          </div>
          <div className="mt-2.5 flex items-center gap-2 rounded-md border border-input bg-background px-2 py-1.5 text-[0.6875rem]">
            <Link2 className="size-3 shrink-0 text-muted-foreground" />
            <span className="min-w-0 flex-1 truncate text-muted-foreground">
              stockharvesting.com/charts?symbol=NILGIRIINF
            </span>
          </div>
          <span className="mt-2.5 inline-flex items-center gap-1 rounded-md bg-brand-gold px-2.5 py-1 text-[0.6875rem] font-bold text-brand-charcoal">
            <Check className="size-3" />
            Link copied
          </span>
        </div>
        <div className="rounded-xl border border-border bg-card px-3 py-2.5 text-xs text-muted-foreground shadow-lg">
          Opens the same stock, timeframe and range.
        </div>
      </div>
    </div>
  );
}
