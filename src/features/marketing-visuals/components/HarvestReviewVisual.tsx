import { ExampleTag, MonoLabel, QualifiedTag, VisualPanel, VisualStage } from "./VisualStage";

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
  { symbol: "NORTHWIND", sector: "Capital Goods" },
  { symbol: "SAHYADRI", sector: "Chemicals" },
  { symbol: "KONKANPH", sector: "Healthcare" },
  { symbol: "VEDANTSTL", sector: "Metals" },
];

export function HarvestReviewVisual({ className }: { className?: string }) {
  return (
    <VisualStage
      label="A weekly stock chart with the latest weeks highlighted in gold, beside this week's shortlist, using example data"
      className={className}
    >
      <div className="relative flex flex-col p-[1.6em]">
        <VisualPanel className="ml-[12%]">
          <div className="flex items-center justify-between gap-[0.8em] border-b border-border px-[1.1em] py-[0.7em]">
            <div className="flex min-w-0 items-baseline gap-[0.7em]">
              <span className="font-semibold">NORTHWIND</span>
              <MonoLabel>BSE · 1W</MonoLabel>
            </div>
            <ExampleTag />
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
                  stroke="var(--landing-grid-line)"
                />
              ))}
              <rect
                x={HIGHLIGHT_FROM * SLOT}
                y="0"
                width={(CANDLES.length - HIGHLIGHT_FROM) * SLOT}
                height={CHART_HEIGHT + 16}
                className="fill-brand-gold/15"
              />
              {CANDLES.map(([open, high, low, close], index) => {
                const centre = index * SLOT + SLOT / 2;
                const tone = close >= open ? "stroke-brand-green fill-brand-green" : "stroke-brand-red fill-brand-red";
                const bodyTop = priceY(Math.max(open, close));
                const bodyHeight = Math.max(2, Math.abs(priceY(open) - priceY(close)));
                return (
                  <g key={index} className={tone}>
                    <line x1={centre} x2={centre} y1={priceY(high)} y2={priceY(low)} strokeWidth="1.4" />
                    <rect x={centre - SLOT * 0.3} y={bodyTop} width={SLOT * 0.6} height={bodyHeight} />
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="flex items-center gap-[0.5em] border-t border-border px-[1.1em] py-[0.55em]">
            <span className="size-[0.6em] bg-brand-gold/60" />
            <MonoLabel>Harvest highlight</MonoLabel>
          </div>
        </VisualPanel>

        <VisualPanel className="relative -mt-[7.5em] w-[56%] border-brand-gold/40">
          <div className="flex items-center justify-between border-b border-border px-[1em] py-[0.7em]">
            <MonoLabel className="text-landing-accent-text">This week</MonoLabel>
            <MonoLabel>Wk 50 · 2026</MonoLabel>
          </div>
          <ul>
            {SHORTLIST.map((row, index) => (
              <li
                key={row.symbol}
                className={`flex items-center gap-[0.8em] px-[1em] py-[0.6em] ${index > 0 ? "border-t border-border" : ""}`}
              >
                <MonoLabel className="w-[1.6em]">{String(index + 1).padStart(2, "0")}</MonoLabel>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.92em] font-semibold">{row.symbol}</span>
                  <span className="block truncate text-[0.75em] text-muted-foreground">{row.sector}</span>
                </span>
                <QualifiedTag />
              </li>
            ))}
          </ul>
        </VisualPanel>
      </div>
    </VisualStage>
  );
}
