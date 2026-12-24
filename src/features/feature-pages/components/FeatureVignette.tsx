import type { ReactNode } from "react";
import {
  Bell,
  Camera,
  Check,
  Link2,
  Mail,
  MessageCircle,
  PenLine,
  Search,
  Share2,
} from "lucide-react";
import { cn } from "@/utils/cn";
import type { Vignette, VignetteTone } from "../lib/vignettes";

const TONE_TEXT: Record<VignetteTone, string> = {
  up: "text-brand-green",
  down: "text-brand-red",
  gold: "text-landing-accent-text",
  muted: "text-landing-text-muted",
};

const TONE_CHIP: Record<VignetteTone, string> = {
  up: "bg-brand-green/12 text-brand-green",
  down: "bg-brand-red/12 text-brand-red",
  gold: "bg-brand-gold/20 text-landing-accent-text",
  muted: "bg-muted text-landing-text-secondary",
};

function Frame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-full max-w-[22rem] overflow-hidden rounded-2xl border border-landing-border bg-card text-foreground shadow-[0_18px_40px_rgb(0_0_0_/0.08)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

function ListVignette({
  vignette,
}: {
  vignette: Extract<Vignette, { type: "list" }>;
}) {
  return (
    <Frame>
      <div className="flex items-center justify-between border-b border-landing-border px-4 py-3">
        <span className="text-[0.8125rem] font-semibold">{vignette.title}</span>
        {vignette.badge && (
          <span className="rounded-full bg-brand-gold/15 px-2 py-0.5 text-[0.625rem] font-semibold text-landing-accent-text">
            {vignette.badge}
          </span>
        )}
      </div>
      <ul className="flex flex-col px-2 py-1.5">
        {vignette.rows.map((row, index) => (
          <li
            key={row.symbol}
            className={cn(
              "flex items-center gap-3 rounded-lg px-2 py-2",
              index === 0 && "bg-muted/70",
            )}
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.75rem] font-semibold">
                {row.symbol}
              </span>
              {row.name && (
                <span className="block truncate text-[0.625rem] text-muted-foreground">
                  {row.name}
                </span>
              )}
              {row.bar !== undefined && (
                <span className="mt-1.5 block h-1.5 rounded-full bg-muted">
                  <span
                    className={cn(
                      "block h-full rounded-full",
                      row.tone === "gold"
                        ? "bg-brand-gold"
                        : row.tone === "up"
                          ? "bg-brand-green"
                          : "bg-landing-text-muted/50",
                    )}
                    style={{ width: `${row.bar}%` }}
                  />
                </span>
              )}
            </span>
            {row.value && (
              <span
                className={cn(
                  "font-mono text-[0.6875rem] font-semibold tabular-nums",
                  TONE_TEXT[row.tone ?? "muted"],
                )}
              >
                {row.value}
              </span>
            )}
            {row.tag && (
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[0.625rem] font-semibold",
                  TONE_CHIP[row.tone ?? "muted"],
                )}
              >
                {row.tag}
              </span>
            )}
          </li>
        ))}
      </ul>
    </Frame>
  );
}

const CANDLES = Array.from({ length: 26 }, (_, i) => {
  const base = 70 - i * 1.7 + Math.sin(i * 0.9) * 5 + Math.cos(i * 0.37) * 3;
  const up = Math.sin(i * 1.7) > -0.35;
  const body = 3 + Math.abs(Math.sin(i * 2.3)) * 5;
  const open = up ? base + body / 2 : base - body / 2;
  const close = up ? base - body / 2 : base + body / 2;
  return {
    x: 10 + i * 9.4,
    open,
    close,
    high: Math.min(open, close) - 3,
    low: Math.max(open, close) + 3,
    up,
  };
});

const BANDS = [7, 15, 22];

function ChartVignette({
  vignette,
}: {
  vignette: Extract<Vignette, { type: "chart" }>;
}) {
  const tools = [
    { key: "camera", icon: Camera },
    { key: "share", icon: Share2 },
    { key: "bell", icon: Bell },
  ] as const;

  return (
    <Frame className="relative">
      <div className="flex items-center gap-2 border-b border-landing-border px-3 py-2.5">
        <span className="text-[0.75rem] font-semibold">
          {vignette.symbol ?? "NILGIRIINF"}
        </span>
        {(vignette.change ?? (vignette.symbol ? undefined : "+2.31%")) && (
          <span className="font-mono text-[0.625rem] text-brand-green">
            {vignette.change ?? "+2.31%"}
          </span>
        )}
        <span className="ml-auto flex items-center gap-1">
          {vignette.tabs?.map((tab) => (
            <span
              key={tab}
              className={cn(
                "rounded-md px-1.5 py-0.5 font-mono text-[0.625rem] font-semibold",
                tab === vignette.activeTab
                  ? "bg-brand-gold text-brand-charcoal"
                  : "text-landing-text-muted",
              )}
            >
              {tab}
            </span>
          ))}
          {!vignette.tabs &&
            tools.map(({ key, icon: Icon }) => (
              <span
                key={key}
                className={cn(
                  "flex size-6 items-center justify-center rounded-md",
                  vignette.tool === key
                    ? "bg-brand-gold text-brand-charcoal"
                    : "text-landing-text-muted",
                )}
              >
                <Icon className="size-3.5" />
              </span>
            ))}
        </span>
      </div>
      <div className="relative flex">
        {vignette.drawing && (
          <div className="flex flex-col gap-1 border-r border-landing-border p-1.5">
            {[PenLine, Search, Share2].map((Icon, index) => (
              <span
                key={index}
                className={cn(
                  "flex size-6 items-center justify-center rounded-md",
                  index === 0
                    ? "bg-brand-gold text-brand-charcoal"
                    : "text-landing-text-muted",
                )}
              >
                <Icon className="size-3.5" />
              </span>
            ))}
          </div>
        )}
        <svg viewBox="0 0 260 110" className="h-36 w-full" aria-hidden="true">
          {[30, 55, 80].map((y) => (
            <line
              key={y}
              x1="0"
              x2="260"
              y1={y}
              y2={y}
              stroke="var(--landing-border)"
              strokeWidth="0.6"
            />
          ))}
          {vignette.bands &&
            BANDS.map((index) => (
              <rect
                key={index}
                x={CANDLES[index].x - 6}
                y="0"
                width="16"
                height="110"
                fill="var(--brand-gold)"
                fillOpacity="0.18"
              />
            ))}
          {vignette.drawing && (
            <line
              x1="12"
              y1="92"
              x2="240"
              y2="22"
              stroke="var(--brand-gold)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          )}
          {CANDLES.map((candle) => (
            <g key={candle.x}>
              <line
                x1={candle.x}
                x2={candle.x}
                y1={candle.high}
                y2={candle.low}
                stroke={candle.up ? "var(--brand-green)" : "var(--brand-red)"}
                strokeWidth="1"
              />
              <rect
                x={candle.x - 2.6}
                y={Math.min(candle.open, candle.close)}
                width="5.2"
                height={Math.max(1.5, Math.abs(candle.open - candle.close))}
                rx="0.8"
                fill={candle.up ? "var(--brand-green)" : "var(--brand-red)"}
              />
            </g>
          ))}
          {vignette.level && (
            <g>
              <line
                x1="0"
                x2="260"
                y1="34"
                y2="34"
                stroke="var(--brand-gold)"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <rect
                x="206"
                y="27"
                width="50"
                height="14"
                rx="3"
                fill="var(--brand-gold)"
              />
              <text
                x="231"
                y="37"
                textAnchor="middle"
                fontSize="8"
                fontWeight="700"
                fill="var(--brand-charcoal)"
              >
                {vignette.level}
              </text>
            </g>
          )}
        </svg>
      </div>
      {vignette.toast && (
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-brand-charcoal px-2.5 py-1 text-[0.625rem] font-semibold text-white shadow-lg">
          <Check className="size-3 text-brand-gold" />
          {vignette.toast}
        </span>
      )}
    </Frame>
  );
}

const BAR_HEIGHTS = [
  34, 52, 28, 61, 45, 72, 38, 55, 30, 66, 48, 80, 42, 58, 36, 70, 50, 62, 33,
  76,
];
const STOOD_OUT = new Set([5, 11, 15, 19]);

function BarsVignette({
  vignette,
}: {
  vignette: Extract<Vignette, { type: "bars" }>;
}) {
  return (
    <Frame className="max-w-[30rem]">
      <div className="flex items-center justify-between border-b border-landing-border px-4 py-3">
        <span>
          <span className="block text-[0.8125rem] font-semibold">
            {vignette.title}
          </span>
          <span className="block font-mono text-[0.625rem] text-muted-foreground">
            {vignette.subtitle}
          </span>
        </span>
        <span className="flex items-center gap-1.5 text-[0.625rem] text-landing-text-secondary">
          <span className="size-2 rounded-sm bg-brand-gold" />
          Stood out
        </span>
      </div>
      <div
        className="flex h-36 items-end gap-1.5 px-4 pt-4 pb-2"
        aria-hidden="true"
      >
        {BAR_HEIGHTS.map((height, index) => (
          <span
            key={index}
            className={cn(
              "flex-1 rounded-t-sm",
              STOOD_OUT.has(index) ? "bg-brand-gold" : "bg-muted",
            )}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <div className="flex justify-between px-4 pb-3 font-mono text-[0.5625rem] text-landing-text-muted">
        <span>Aug</span>
        <span>Sep</span>
        <span>Oct</span>
        <span>Nov</span>
        <span>Dec</span>
      </div>
    </Frame>
  );
}

function NotesVignette({
  vignette,
}: {
  vignette: Extract<Vignette, { type: "notes" }>;
}) {
  return (
    <div className="flex w-full max-w-[20rem] flex-col gap-2.5">
      {vignette.items.map((item, index) => (
        <div
          key={item.title}
          className={cn(
            "flex items-center gap-3 rounded-2xl border border-landing-border bg-card px-3.5 py-3 shadow-[0_12px_30px_rgb(0_0_0_/0.07)]",
            index === 1 && "ml-6",
          )}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-brand-gold/15 text-landing-accent-text">
            <item.icon className="size-4" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[0.75rem] font-semibold text-foreground">
              {item.title}
            </span>
            <span className="block truncate font-mono text-[0.625rem] text-muted-foreground">
              {item.detail}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

function ShareVignette({
  vignette,
}: {
  vignette: Extract<Vignette, { type: "share" }>;
}) {
  return (
    <div className="flex w-full max-w-[24rem] flex-col gap-3">
      <ChartVignette
        vignette={{ type: "chart", symbol: "RELIANCE", tool: "share" }}
      />
      <Frame className="max-w-none">
        <div className="flex items-center gap-2 px-3.5 py-3">
          <Link2 className="size-4 shrink-0 text-landing-accent-text" />
          <span className="min-w-0 flex-1 truncate font-mono text-[0.625rem] text-landing-text-secondary">
            stockharvesting.com/charts?symbol=RELIANCE
          </span>
          <span className="rounded-full bg-brand-gold px-2 py-0.5 text-[0.625rem] font-bold text-brand-charcoal">
            Copied
          </span>
        </div>
        {vignette.targets && (
          <div className="flex gap-2 border-t border-landing-border px-3.5 py-2.5">
            {[
              { icon: MessageCircle, label: "Chat" },
              { icon: Mail, label: "Email" },
              { icon: Share2, label: "Social" },
              { icon: Camera, label: "Image" },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-[0.625rem] font-medium text-landing-text-secondary"
              >
                <Icon className="size-3" />
                {label}
              </span>
            ))}
          </div>
        )}
      </Frame>
    </div>
  );
}

function SearchVignette({
  vignette,
}: {
  vignette: Extract<Vignette, { type: "search" }>;
}) {
  return (
    <Frame>
      <div className="flex items-center gap-2 border-b border-landing-border px-3.5 py-3">
        <Search className="size-4 text-landing-text-muted" />
        <span className="text-[0.8125rem] font-medium">{vignette.query}</span>
        <span className="h-4 w-px animate-pulse bg-foreground motion-reduce:animate-none" />
      </div>
      <ul className="flex flex-col px-2 py-1.5">
        {vignette.results.map((result, index) => (
          <li
            key={result.label}
            className={cn(
              "flex items-center gap-3 rounded-lg px-2 py-2",
              index === 0 && "bg-muted/70",
            )}
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.75rem] font-semibold">
                {result.label}
              </span>
              <span className="block truncate text-[0.625rem] text-muted-foreground">
                {result.detail}
              </span>
            </span>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[0.625rem] font-semibold",
                index === 0
                  ? "bg-brand-gold text-brand-charcoal"
                  : "bg-muted text-landing-text-secondary",
              )}
            >
              {result.kind}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function FeatureVignette({ vignette }: { vignette: Vignette }) {
  let content: ReactNode;
  switch (vignette.type) {
    case "list":
      content = <ListVignette vignette={vignette} />;
      break;
    case "chart":
      content = <ChartVignette vignette={vignette} />;
      break;
    case "bars":
      content = <BarsVignette vignette={vignette} />;
      break;
    case "notes":
      content = <NotesVignette vignette={vignette} />;
      break;
    case "share":
      content = <ShareVignette vignette={vignette} />;
      break;
    case "search":
      content = <SearchVignette vignette={vignette} />;
      break;
  }
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      {content}
    </div>
  );
}
