import {
  Bell,
  Camera,
  CandlestickChart,
  ChevronDown,
  ChevronUp,
  Crosshair,
  Eye,
  EyeOff,
  List,
  Lock,
  Maximize,
  PenLine,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Search,
  Share2,
  SquareDashed,
  StickyNote,
  Sun,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { buildExampleCandles, candleScale } from "../../lib/example-candles";
import { PERFORMANCE_EXAMPLE } from "../../lib/platform-example-data";

const CANDLES = buildExampleCandles(92, 7, 0.58);
const BANDS: Array<[number, number]> = [
  [55, 59],
  [66, 72],
  [81, 91],
];
const WIDTH = 1000;
const HEIGHT = 440;
const PLOT = { x: 12, y: 24, width: 900, height: 330 };
const VOLUME_TOP = 368;
const VOLUME_HEIGHT = 44;
const TIME_LABELS = ["Jun", "2025", "Jun", "2026", "Jun", "Nov"];
const RANGES = [
  "1D",
  "2D",
  "3D",
  "5D",
  "10D",
  "1M",
  "2M",
  "3M",
  "6M",
  "1Y",
  "2Y",
  "3Y",
  "5Y",
  "MAX",
];
const TOOLS = [Crosshair, TrendingUp, PenLine, SquareDashed, StickyNote, Lock];
const HISTORY_TOOLS = [RotateCcw, RotateCw, EyeOff, Trash2];

function ChartSvg() {
  const scale = candleScale(CANDLES, PLOT.width, PLOT.height);
  const maxVolume = 1;
  const last = CANDLES[CANDLES.length - 1];
  const lastY = PLOT.y + scale.y(last.close);
  const priceLabels = [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
    y: PLOT.y + PLOT.height * ratio,
    label: `₹${Math.round(1480 - ratio * 560).toLocaleString("en-IN")}`,
  }));

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="block w-full"
      fill="none"
    >
      {priceLabels.map((label) => (
        <line
          key={label.y}
          x1="0"
          x2={PLOT.x + PLOT.width}
          y1={label.y}
          y2={label.y}
          className="stroke-foreground/5"
        />
      ))}
      {[150, 300, 450, 600, 750].map((x) => (
        <line
          key={x}
          x1={x}
          x2={x}
          y1="0"
          y2={VOLUME_TOP + VOLUME_HEIGHT}
          className="stroke-foreground/5"
        />
      ))}

      {BANDS.map(([from, to]) => {
        const x = PLOT.x + from * scale.slot;
        const width = (to - from + 1) * scale.slot;
        return (
          <g key={from}>
            <rect
              x={x}
              y="0"
              width={width}
              height={VOLUME_TOP + VOLUME_HEIGHT}
              fill="var(--marketing-scan-band)"
            />
            <rect
              x={x}
              y="0"
              width="1.5"
              height={VOLUME_TOP + VOLUME_HEIGHT}
              fill="var(--marketing-scan-edge)"
            />
            <rect
              x={x + width - 1.5}
              y="0"
              width="1.5"
              height={VOLUME_TOP + VOLUME_HEIGHT}
              fill="var(--marketing-scan-edge)"
            />
          </g>
        );
      })}

      {CANDLES.map((candle, index) => {
        const centre = PLOT.x + index * scale.slot + scale.slot / 2;
        const rising = candle.close >= candle.open;
        const top = PLOT.y + scale.y(Math.max(candle.open, candle.close));
        const bodyHeight = Math.max(
          1.5,
          Math.abs(scale.y(candle.open) - scale.y(candle.close)),
        );
        const volume = (0.35 + ((index * 37) % 11) / 16) * maxVolume;
        return (
          <g
            key={index}
            className={
              rising
                ? "fill-brand-green stroke-brand-green"
                : "fill-brand-red stroke-brand-red"
            }
          >
            <line
              x1={centre}
              x2={centre}
              y1={PLOT.y + scale.y(candle.high)}
              y2={PLOT.y + scale.y(candle.low)}
              strokeWidth="1.2"
            />
            <rect
              x={centre - scale.slot * 0.34}
              y={top}
              width={scale.slot * 0.68}
              height={bodyHeight}
            />
            <rect
              x={centre - scale.slot * 0.34}
              y={VOLUME_TOP + VOLUME_HEIGHT - volume * VOLUME_HEIGHT}
              width={scale.slot * 0.68}
              height={volume * VOLUME_HEIGHT}
              opacity="0.3"
              stroke="none"
            />
          </g>
        );
      })}

      <line
        x1="0"
        x2={PLOT.x + PLOT.width}
        y1={lastY}
        y2={lastY}
        className="stroke-brand-gold"
        strokeDasharray="2 3"
      />
      <line
        x1={PLOT.x + PLOT.width + 8}
        x2={PLOT.x + PLOT.width + 8}
        y1="0"
        y2={HEIGHT}
        className="stroke-border"
      />
      {priceLabels.map((label) => (
        <text
          key={label.y}
          x={PLOT.x + PLOT.width + 16}
          y={label.y + 4}
          className="fill-muted-foreground text-[11px]"
        >
          {label.label}
        </text>
      ))}
      <rect
        x={PLOT.x + PLOT.width + 12}
        y={lastY - 10}
        width="70"
        height="20"
        rx="2"
        className="fill-brand-gold"
      />
      <text
        x={PLOT.x + PLOT.width + 47}
        y={lastY + 4}
        textAnchor="middle"
        className="fill-primary-foreground text-[11px] font-semibold"
      >
        ₹1,436.20
      </text>

      {TIME_LABELS.map((label, index) => (
        <text
          key={`${label}-${index}`}
          x={70 + index * 150}
          y={HEIGHT - 6}
          textAnchor="middle"
          className="fill-muted-foreground text-[11px]"
        >
          {label}
        </text>
      ))}

      <text
        x="16"
        y={VOLUME_TOP + 34}
        className="fill-foreground/70 text-[18px] font-black tracking-tighter"
      >
        TV
      </text>
      <text
        x="46"
        y={VOLUME_TOP + 32}
        className="fill-muted-foreground/70 text-[9px] font-medium tracking-wider uppercase"
      >
        Example data
      </text>
      <text
        x={PLOT.x + PLOT.width - 6}
        y={VOLUME_TOP + 34}
        textAnchor="end"
        className="text-[14px] font-bold"
      >
        <tspan className="fill-foreground/35">Stock </tspan>
        <tspan className="fill-brand-gold/60">Harvesting</tspan>
      </text>
    </svg>
  );
}

function ToolbarIcon({ icon: Icon }: { icon: typeof Bell }) {
  return (
    <span className="flex size-7 items-center justify-center rounded-md text-muted-foreground">
      <Icon className="size-4" />
    </span>
  );
}

export function PlatformChartVisual({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label="The Stock Harvesting chart workspace: a weekly candlestick chart with the qualifying weeks highlighted in yellow, drawing tools, a performance panel and range tabs, with example data"
      className={cn(
        "pointer-events-none overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-2xl shadow-black/20 select-none",
        className,
      )}
    >
      <div className="flex h-10 items-center gap-1.5 border-b border-border/60 px-2">
        <span className="flex items-center gap-1.5 px-1 text-sm font-semibold">
          <CandlestickChart className="size-4 text-brand-gold" />
          Candlestick
          <ChevronDown className="size-3 text-muted-foreground" />
        </span>
        {["1D", "1W", "1M"].map((frame) => (
          <span
            key={frame}
            className={cn(
              "rounded-md px-2 py-1 text-xs font-medium",
              frame === "1W"
                ? "bg-muted text-foreground"
                : "text-muted-foreground",
            )}
          >
            {frame}
          </span>
        ))}
        <span className="mx-1 h-5 w-px bg-border/60" />
        <span className="flex items-center gap-1 px-1.5 text-sm font-medium">
          5x
          <ChevronDown className="size-3 text-muted-foreground" />
        </span>
        <div className="ml-auto flex items-center gap-1">
          {!compact && (
            <>
              <span className="hidden text-[0.6875rem] text-muted-foreground xl:inline">
                Data through: 11 Dec 2026
              </span>
              <ToolbarIcon icon={RefreshCw} />
              <span className="mx-0.5 h-5 w-px bg-border/60" />
              <ToolbarIcon icon={Camera} />
              <ToolbarIcon icon={Share2} />
              <span className="mx-0.5 h-5 w-px bg-border/60" />
              <ToolbarIcon icon={List} />
              <ToolbarIcon icon={Bell} />
              <ToolbarIcon icon={Maximize} />
              <ToolbarIcon icon={Sun} />
              <span className="ml-1 hidden h-8 w-48 items-center gap-2 rounded-md border border-border bg-muted/40 px-2.5 text-xs text-muted-foreground lg:flex">
                <Search className="size-3.5" />
                Search stocks...
                <span className="ml-auto rounded border border-border px-1 text-[0.625rem]">
                  Ctrl K
                </span>
              </span>
            </>
          )}
          <span className="ml-1 flex size-7 items-center justify-center rounded-full bg-primary text-[0.625rem] font-semibold text-primary-foreground">
            SH
          </span>
        </div>
      </div>

      <div className="flex">
        {!compact && (
          <div className="flex w-11 shrink-0 flex-col items-center gap-1.5 border-r border-border/60 py-2.5">
            {TOOLS.map((Icon, index) => (
              <span
                key={index}
                className={cn(
                  "relative flex size-8 items-center justify-center rounded-md text-muted-foreground",
                  index === 0 && "bg-muted text-brand-gold",
                )}
              >
                {index === 0 && (
                  <span className="absolute inset-y-1 left-0 w-0.5 rounded-full bg-brand-gold" />
                )}
                <Icon className="size-4" />
              </span>
            ))}
            <span className="my-1 h-px w-6 bg-border/60" />
            {HISTORY_TOOLS.map((Icon, index) => (
              <span
                key={index}
                className="flex size-8 items-center justify-center text-muted-foreground/70"
              >
                <Icon className="size-4" />
              </span>
            ))}
          </div>
        )}

        <div className="relative min-w-0 flex-1">
          <ChartSvg />

          <div className="absolute top-2 left-3">
            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold tracking-tight">
                NORTHWIND
              </span>
              <span className="text-xs text-muted-foreground/80">BSE</span>
              <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[0.625rem] font-semibold text-landing-accent-text">
                Signal
              </span>
            </div>
            <div className="mt-0.5 flex items-baseline gap-2 tabular-nums">
              <span className="text-lg font-bold">₹1,436.20</span>
              <span className="text-sm font-semibold text-brand-green">
                +32.40 (+2.31%)
              </span>
            </div>
            {!compact && (
              <div className="mt-1 flex gap-3 text-[0.6875rem] text-muted-foreground/70 tabular-nums">
                <span>
                  O <span className="text-muted-foreground">₹1,404.00</span>
                </span>
                <span>
                  H <span className="text-muted-foreground">₹1,441.90</span>
                </span>
                <span>
                  L <span className="text-muted-foreground">₹1,398.10</span>
                </span>
                <span>
                  C <span className="text-muted-foreground">₹1,436.20</span>
                </span>
                <span>
                  V <span className="text-muted-foreground">4.12L</span>
                </span>
              </div>
            )}
          </div>

          <div className="absolute top-1/2 left-3 w-42 -translate-y-1/2 rounded-md border border-border/60 bg-popover/80 backdrop-blur-sm">
            <div className="flex items-center justify-between px-2 py-1">
              <span className="font-mono text-[0.5625rem] font-semibold tracking-widest text-muted-foreground uppercase">
                Performance
              </span>
              <ChevronUp className="size-3 text-muted-foreground" />
            </div>
            <div className="flex flex-col gap-0.5 px-2 pb-1.5">
              {PERFORMANCE_EXAMPLE.primary.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-2 text-[10.5px] tabular-nums"
                >
                  <span className="text-muted-foreground">{row.label}</span>
                  <span
                    className={cn(
                      "font-semibold",
                      row.tone === "positive" && "text-brand-green",
                      row.tone === "negative" && "text-brand-red",
                    )}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
              {!compact && <div className="my-0.5 h-px bg-border/60" />}
              {!compact &&
                PERFORMANCE_EXAMPLE.secondary.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-2 text-[10.5px] tabular-nums"
                  >
                    <span className="text-muted-foreground">{row.label}</span>
                    <span
                      className={cn(
                        "font-semibold",
                        row.tone === "positive"
                          ? "text-brand-green"
                          : "text-brand-red",
                      )}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {!compact && (
        <div className="flex h-9 items-center justify-between gap-3 border-t border-border/60 px-2">
          <div className="flex items-center gap-1 overflow-hidden">
            {RANGES.map((range) => (
              <span
                key={range}
                className={cn(
                  "h-6 shrink-0 rounded-sm px-2 text-xs leading-6 font-medium",
                  range === "MAX"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground",
                )}
              >
                {range}
              </span>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-0.5 text-[0.6875rem] font-semibold text-muted-foreground">
            <span className="rounded bg-muted px-1.5 py-0.5 text-foreground">
              Auto
            </span>
            <span className="px-1.5">%</span>
            <span className="rounded bg-muted px-1.5 py-0.5 text-foreground">
              Stats
            </span>
            <Eye className="mx-1 size-3.5 text-brand-gold" />
          </div>
        </div>
      )}
    </div>
  );
}
