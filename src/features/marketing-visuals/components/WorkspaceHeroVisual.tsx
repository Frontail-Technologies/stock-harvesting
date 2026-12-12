import type { ReactNode } from "react";
import { buildExampleCandles } from "../lib/example-candles";
import { ExampleCandles } from "./ExampleCandles";

const CANDLES = buildExampleCandles(64, 7, 0.62);
const HIGHLIGHT_FROM = 52;
const CHART = { x: 72, y: 92, width: 930, height: 400 };
const RANGES = ["1M", "3M", "6M", "1Y", "5Y", "MAX"];
const TIMEFRAMES = ["1D", "1W", "1M"];
const BACKTEST_ROWS = [
  ["SIGNALS", "12"],
  ["HIT RATIO", "58%"],
  ["AVG HOLD", "31D"],
  ["MAX DRAWDOWN", "-9.4%"],
];
const PRICE_LABELS = ["₹1,420", "₹1,300", "₹1,180", "₹1,060", "₹940"];

function RailIcon({ y, children }: { y: number; children: ReactNode }) {
  return (
    <g transform={`translate(26 ${y})`} className="stroke-muted-foreground" strokeWidth="1.4" fill="none">
      {children}
    </g>
  );
}

export function WorkspaceHeroVisual({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="The Stock Harvesting chart workspace: a weekly candlestick chart with recent weeks highlighted in gold, drawing tools, range tabs and an example backtest panel"
      className={className}
    >
      <svg viewBox="0 0 1200 620" className="w-full" fill="none">
        <defs>
          <filter id="hero-gold-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect x="0.5" y="0.5" width="1199" height="619" rx="6" className="fill-card stroke-border" />
        {[[0, 0], [1194, 0], [0, 614], [1194, 614]].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="6" height="6" className="fill-brand-gold" />
        ))}

        <line x1="0" x2="1200" y1="52" y2="52" className="stroke-border" />
        <rect x="18" y="16" width="10" height="20" className="fill-brand-gold" />
        <text x="38" y="31" className="fill-foreground text-[15px] font-semibold">Candlestick</text>
        {TIMEFRAMES.map((frame, index) => {
          const x = 160 + index * 52;
          const active = frame === "1W";
          return (
            <g key={frame}>
              {active && <rect x={x - 8} y="13" width="40" height="26" rx="3" className="fill-landing-fg/8" />}
              <text x={x} y="31" className={`${active ? "fill-foreground" : "fill-muted-foreground"} font-mono text-[13px]`}>
                {frame}
              </text>
            </g>
          );
        })}
        <text x="1036" y="31" textAnchor="end" className="fill-foreground text-[15px] font-semibold">NORTHWIND</text>
        <text x="1048" y="31" className="fill-muted-foreground font-mono text-[12px] tracking-[0.12em]">BSE</text>
        <rect x="1100" y="16" width="84" height="22" rx="2" className="stroke-border" />
        <text x="1142" y="31" textAnchor="middle" className="fill-muted-foreground font-mono text-[11px] tracking-[0.18em]">
          EXAMPLE
        </text>

        <line x1="52" x2="52" y1="52" y2="566" className="stroke-border" />
        <RailIcon y={84}>
          <circle r="7" />
          <path d="M0 -11V-5M0 5V11M-11 0H-5M5 0H11" />
        </RailIcon>
        <RailIcon y={128}>
          <path d="M-9 8L9 -8" />
          <rect x="-11" y="6" width="4" height="4" />
          <rect x="7" y="-10" width="4" height="4" />
        </RailIcon>
        <RailIcon y={172}>
          <rect x="-10" y="-5" width="20" height="10" />
          <path d="M-5 -5V-1M0 -5V1M5 -5V-1" />
        </RailIcon>
        <RailIcon y={216}>
          <rect x="-9" y="-7" width="18" height="14" strokeDasharray="3 2" />
        </RailIcon>
        <RailIcon y={260}>
          <path d="M-7 -8H7M0 -8V8" />
        </RailIcon>
        <RailIcon y={304}>
          <rect x="-7" y="-2" width="14" height="10" />
          <path d="M-4 -2V-6a4 4 0 0 1 8 0V-2" />
        </RailIcon>

        {[0.2, 0.4, 0.6, 0.8].map((ratio) => (
          <line
            key={ratio}
            x1={CHART.x}
            x2={CHART.x + CHART.width}
            y1={CHART.y + CHART.height * ratio}
            y2={CHART.y + CHART.height * ratio}
            stroke="var(--landing-grid-line)"
          />
        ))}
        <ExampleCandles
          candles={CANDLES}
          width={CHART.width}
          height={CHART.height}
          highlightFrom={HIGHLIGHT_FROM}
          x={CHART.x}
          y={CHART.y}
        />
        <g filter="url(#hero-gold-glow)">
          <rect x={CHART.x + (HIGHLIGHT_FROM * CHART.width) / CANDLES.length} y="70" width="8" height="8" className="fill-brand-gold" />
        </g>
        <text
          x={CHART.x + (HIGHLIGHT_FROM * CHART.width) / CANDLES.length + 16}
          y="78"
          className="fill-landing-accent-text font-mono text-[12px] tracking-[0.2em]"
        >
          HARVEST
        </text>

        <line x1="1018" x2="1018" y1="52" y2="566" className="stroke-border" />
        {PRICE_LABELS.map((label, index) => (
          <text
            key={label}
            x="1032"
            y={CHART.y + 8 + index * (CHART.height / (PRICE_LABELS.length - 1))}
            className="fill-muted-foreground font-mono text-[12px]"
          >
            {label}
          </text>
        ))}
        <rect x="1026" y={CHART.y - 6} width="86" height="24" rx="2" className="fill-brand-gold" />
        <text x="1069" y={CHART.y + 11} textAnchor="middle" className="fill-primary-foreground font-mono text-[12px] font-semibold">
          ₹1,436.20
        </text>

        <g transform="translate(84 104)">
          <rect width="236" height="166" rx="4" className="fill-background/90 stroke-border" />
          <text x="16" y="28" className="fill-landing-accent-text font-mono text-[11px] tracking-[0.2em]">BACKTEST</text>
          <text x="220" y="28" textAnchor="end" className="fill-muted-foreground font-mono text-[10px] tracking-[0.16em]">
            EXAMPLE
          </text>
          {BACKTEST_ROWS.map(([label, value], index) => (
            <g key={label} transform={`translate(0 ${54 + index * 28})`}>
              <text x="16" className="fill-muted-foreground font-mono text-[11px] tracking-[0.12em]">{label}</text>
              <text
                x="220"
                textAnchor="end"
                className={`${value.startsWith("-") ? "fill-brand-red" : "fill-foreground"} font-mono text-[13px] font-semibold`}
              >
                {value}
              </text>
            </g>
          ))}
        </g>

        <line x1="52" x2="1200" y1="566" y2="566" className="stroke-border" />
        {RANGES.map((range, index) => {
          const x = 76 + index * 58;
          const active = range === "MAX";
          return (
            <g key={range}>
              {active && <rect x={x - 10} y="578" width="50" height="26" rx="3" className="fill-brand-gold" />}
              <text
                x={x + 15}
                y="596"
                textAnchor="middle"
                className={`${active ? "fill-primary-foreground font-semibold" : "fill-muted-foreground"} font-mono text-[12px]`}
              >
                {range}
              </text>
            </g>
          );
        })}
        <text x="1180" y="596" textAnchor="end" className="fill-muted-foreground font-mono text-[11px] tracking-[0.16em]">
          AUTO · %
        </text>
      </svg>
    </div>
  );
}
