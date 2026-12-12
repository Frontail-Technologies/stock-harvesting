import type { ReactNode } from "react";
import { buildExampleCandles } from "../lib/example-candles";
import { ExampleCandles } from "./ExampleCandles";

const MINI_CANDLES = buildExampleCandles(26, 11, 0.5);
const SHORT_CANDLES = buildExampleCandles(30, 23, 0.6);

function MiniFrame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 280 140" className="w-full" fill="none" role="img" aria-label={label}>
      <rect x="0.5" y="0.5" width="279" height="139" rx="3" className="fill-background stroke-border" />
      {children}
    </svg>
  );
}

function GoldDot({ x, y, size = 6 }: { x: number; y: number; size?: number }) {
  return <rect x={x} y={y} width={size} height={size} className="fill-brand-gold" />;
}

export function MiniChartVisual() {
  return (
    <MiniFrame label="A small candlestick chart">
      <text x="14" y="22" className="fill-muted-foreground font-mono text-[9px] tracking-[0.16em]">1D · 1W · 1M</text>
      <ExampleCandles candles={MINI_CANDLES} width={252} height={92} x={14} y={34} />
    </MiniFrame>
  );
}

export function MiniShortlistVisual() {
  const rows = ["NORTHWIND", "SAHYADRI", "KONKANPH"];
  return (
    <MiniFrame label="A weekly shortlist of three example stocks">
      <text x="14" y="22" className="fill-landing-accent-text font-mono text-[9px] tracking-[0.18em]">THIS WEEK</text>
      {rows.map((symbol, index) => {
        const y = 36 + index * 32;
        return (
          <g key={symbol}>
            <line x1="14" x2="266" y1={y} y2={y} className="stroke-border" />
            <text x="14" y={y + 20} className="fill-muted-foreground font-mono text-[9px]">{`0${index + 1}`}</text>
            <text x="38" y={y + 20} className="fill-foreground text-[11px] font-semibold">{symbol}</text>
            <GoldDot x={190} y={y + 13} size={5} />
            <text x="200" y={y + 19} className="fill-landing-accent-text font-mono text-[8px] tracking-[0.14em]">QUALIFIED</text>
          </g>
        );
      })}
    </MiniFrame>
  );
}

export function MiniBacktestVisual() {
  const points = [10, 18, 14, 26, 22, 34, 30, 44, 40, 56, 52, 66, 72];
  const path = points
    .map((value, index) => `${index === 0 ? "M" : "L"}${14 + index * 21} ${120 - value}`)
    .join(" ");
  return (
    <MiniFrame label="An example backtest curve with entry markers">
      <text x="14" y="22" className="fill-muted-foreground font-mono text-[9px] tracking-[0.16em]">BACKTEST · EXAMPLE</text>
      <line x1="14" x2="266" y1="120" y2="120" className="stroke-border" />
      <path d={path} className="stroke-brand-green" strokeWidth="1.6" />
      {[1, 5, 9].map((index) => (
        <GoldDot key={index} x={14 + index * 21 - 3} y={120 - points[index] - 3} />
      ))}
    </MiniFrame>
  );
}

export function MiniSectorsVisual() {
  const sectors: Array<[string, number]> = [
    ["CAPITAL GOODS", 0.86],
    ["HEALTHCARE", 0.68],
    ["IT", 0.52],
    ["METALS", 0.34],
  ];
  return (
    <MiniFrame label="Sectors compared with horizontal bars">
      <text x="14" y="22" className="fill-muted-foreground font-mono text-[9px] tracking-[0.16em]">SECTORS · 55D</text>
      {sectors.map(([name, value], index) => {
        const y = 36 + index * 24;
        return (
          <g key={name}>
            <text x="14" y={y + 11} className="fill-muted-foreground font-mono text-[8px] tracking-[0.1em]">{name}</text>
            <rect x="110" y={y + 3} width="156" height="10" className="fill-landing-fg/5" />
            <rect x="110" y={y + 3} width={156 * value} height="10" className={index === 0 ? "fill-brand-gold" : "fill-landing-fg/25"} />
          </g>
        );
      })}
    </MiniFrame>
  );
}

export function MiniAlertVisual() {
  return (
    <MiniFrame label="A price line approaching a dashed alert level">
      <text x="14" y="22" className="fill-muted-foreground font-mono text-[9px] tracking-[0.16em]">PRICE ALERT</text>
      <line x1="14" x2="266" y1="52" y2="52" className="stroke-landing-accent-text" strokeDasharray="4 4" />
      <rect x="196" y="42" width="70" height="20" rx="2" className="fill-brand-gold" />
      <text x="231" y="56" textAnchor="middle" className="fill-primary-foreground font-mono text-[9px] font-semibold">₹1,300</text>
      <path
        d="M14 118L40 108L62 112L86 96L108 100L132 84L156 88L178 70L198 74L220 58"
        className="stroke-foreground/80"
        strokeWidth="1.6"
      />
      <g transform="translate(222 70)" className="stroke-landing-accent-text" strokeWidth="1.4">
        <path d="M-6 6h12M-4 6V0a4 4 0 0 1 8 0v6M-1.5 9h3" />
      </g>
    </MiniFrame>
  );
}

export function MiniShareVisual() {
  return (
    <MiniFrame label="A chart snapshot with a share link">
      <rect x="14" y="16" width="158" height="108" rx="2" className="stroke-border" />
      <ExampleCandles candles={SHORT_CANDLES} width={142} height={70} highlightFrom={24} x={22} y={40} />
      <text x="22" y="32" className="fill-muted-foreground font-mono text-[8px] tracking-[0.14em]">SNAPSHOT.PNG</text>
      <rect x="184" y="44" width="82" height="22" rx="2" className="stroke-landing-accent-text/60" />
      <text x="225" y="58" textAnchor="middle" className="fill-landing-accent-text font-mono text-[8px] tracking-[0.12em]">COPY LINK</text>
      <rect x="184" y="74" width="82" height="22" rx="2" className="stroke-border" />
      <text x="225" y="88" textAnchor="middle" className="fill-muted-foreground font-mono text-[8px] tracking-[0.12em]">DOWNLOAD</text>
    </MiniFrame>
  );
}
