import { ArrowUpRight, Star } from "lucide-react";
import { ExampleTag, VisualPanel, VisualPill, VisualStage } from "./VisualStage";

const CANDLES: Array<[number, number, number, number]> = [
  [42, 45, 40, 44], [44, 46, 41, 42], [42, 43, 38, 39], [39, 42, 37, 41], [41, 44, 40, 43],
  [43, 44, 39, 40], [40, 41, 36, 37], [37, 40, 35, 39], [39, 43, 38, 42], [42, 45, 41, 44],
  [44, 47, 43, 46], [46, 47, 42, 43], [43, 46, 42, 45], [45, 49, 44, 48], [48, 50, 45, 46],
  [46, 49, 45, 48], [48, 52, 47, 51], [51, 53, 48, 49], [49, 53, 48, 52], [52, 56, 51, 55],
  [55, 57, 52, 53], [53, 58, 52, 57], [57, 61, 56, 60], [60, 62, 57, 58], [58, 63, 57, 62],
  [62, 66, 61, 65], [65, 67, 62, 63], [63, 68, 62, 67],
];

const HIGHLIGHT_FROM = 21;
const CHART_WIDTH = 560;
const CHART_HEIGHT = 240;
const PRICE_MIN = 32;
const PRICE_MAX = 70;
const SLOT = CHART_WIDTH / CANDLES.length;

function priceY(price: number): number {
  return CHART_HEIGHT - ((price - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * CHART_HEIGHT;
}

const SHORTLIST = [
  { symbol: "NORTHWIND", sector: "Capital Goods", change: "+4.8%" },
  { symbol: "SAHYADRI", sector: "Chemicals", change: "+3.1%" },
  { symbol: "KONKANPH", sector: "Healthcare", change: "+2.6%" },
  { symbol: "VEDANTSTL", sector: "Metals", change: "+1.9%" },
];

export function HarvestReviewVisual({ className }: { className?: string }) {
  return (
    <VisualStage
      label="A weekly stock chart with the latest weeks highlighted in gold, beside a short list of this week's Harvest results, using example data"
      className={className}
    >
      <div className="relative flex flex-col p-[1.6em]">
        <VisualPanel className="ml-[12%]">
          <div className="flex items-center justify-between gap-[0.8em] border-b border-white/8 px-[1.1em] py-[0.7em]">
            <div className="flex min-w-0 items-baseline gap-[0.6em]">
              <span className="font-semibold">NORTHWIND</span>
              <span className="text-[0.8em] text-muted-foreground">BSE · 1W</span>
            </div>
            <div className="flex items-center gap-[0.6em]">
              <span className="font-semibold tabular-nums">₹1,284.50</span>
              <VisualPill tone="green">+4.8%</VisualPill>
            </div>
          </div>
          <div className="px-[0.8em] pt-[0.9em] pb-[0.5em]">
            <svg viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT + 16}`} className="w-full" fill="none">
              {[0.25, 0.5, 0.75].map((ratio) => (
                <line
                  key={ratio}
                  x1="0"
                  x2={CHART_WIDTH}
                  y1={CHART_HEIGHT * ratio}
                  y2={CHART_HEIGHT * ratio}
                  stroke="rgb(255 255 255 / 0.06)"
                  strokeDasharray="4 6"
                />
              ))}
              <rect
                x={HIGHLIGHT_FROM * SLOT}
                y="0"
                width={(CANDLES.length - HIGHLIGHT_FROM) * SLOT}
                height={CHART_HEIGHT + 16}
                rx="6"
                className="fill-brand-gold/15"
              />
              <line
                x1={HIGHLIGHT_FROM * SLOT}
                x2={HIGHLIGHT_FROM * SLOT}
                y1="0"
                y2={CHART_HEIGHT + 16}
                className="stroke-brand-gold/60"
                strokeDasharray="3 4"
              />
              {CANDLES.map(([open, high, low, close], index) => {
                const centre = index * SLOT + SLOT / 2;
                const rising = close >= open;
                const tone = rising ? "stroke-brand-green fill-brand-green" : "stroke-brand-red fill-brand-red";
                const bodyTop = priceY(Math.max(open, close));
                const bodyHeight = Math.max(2, Math.abs(priceY(open) - priceY(close)));
                return (
                  <g key={index} className={tone}>
                    <line x1={centre} x2={centre} y1={priceY(high)} y2={priceY(low)} strokeWidth="1.4" />
                    <rect x={centre - SLOT * 0.3} y={bodyTop} width={SLOT * 0.6} height={bodyHeight} rx="1" />
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="flex items-center justify-between border-t border-white/8 px-[1.1em] py-[0.55em] text-[0.8em] text-muted-foreground">
            <span className="flex items-center gap-[0.4em]">
              <span className="size-[0.7em] rounded-[0.15em] bg-brand-gold/60" />
              Harvest highlight
            </span>
            <ExampleTag />
          </div>
        </VisualPanel>

        <VisualPanel className="relative -mt-[7.5em] w-[58%]">
          <div className="flex items-center justify-between border-b border-white/8 px-[1em] py-[0.7em]">
            <span className="flex items-center gap-[0.45em] font-semibold">
              <Star className="size-[1em] text-brand-gold" />
              This week&apos;s Harvest
            </span>
            <span className="text-[0.78em] text-muted-foreground">Week of 11 Dec</span>
          </div>
          <ul>
            {SHORTLIST.map((row, index) => (
              <li
                key={row.symbol}
                className={`flex items-center gap-[0.7em] px-[1em] py-[0.6em] ${index > 0 ? "border-t border-white/6" : "bg-brand-gold/8"}`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.92em] font-semibold">{row.symbol}</span>
                  <span className="block truncate text-[0.75em] text-muted-foreground">{row.sector}</span>
                </span>
                <span className="text-[0.85em] font-medium text-brand-green tabular-nums">{row.change}</span>
                <VisualPill tone="gold">Qualified</VisualPill>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-center gap-[0.35em] border-t border-white/8 py-[0.6em] text-[0.8em] font-medium text-brand-gold">
            Open chart
            <ArrowUpRight className="size-[1em]" />
          </div>
        </VisualPanel>
      </div>
    </VisualStage>
  );
}
