const TICKER = [
  { symbol: "NILGIRIINF", move: 4.82 },
  { symbol: "SAHYADRI", move: 3.1 },
  { symbol: "KONKANPH", move: -0.86 },
  { symbol: "INDUSPWR", move: 2.11 },
  { symbol: "VEDANTSTL", move: 1.94 },
  { symbol: "DECCANBIO", move: 1.42 },
  { symbol: "MALABARIT", move: 1.27 },
  { symbol: "SUNDERWAVE", move: -0.42 },
  { symbol: "PALASHFIN", move: 0.95 },
];

const LINE =
  "M0 118 C 70 116, 110 104, 170 108 S 260 120, 320 100 S 420 76, 480 88 S 570 110, 640 84 S 740 52, 800 66 S 900 92, 960 64 S 1060 30, 1120 44 S 1220 62, 1280 36 S 1360 22, 1380 24";

function TickerRow() {
  return (
    <ul className="flex shrink-0 items-center gap-8 pr-8">
      {TICKER.map((item) => (
        <li
          key={item.symbol}
          className="flex items-center gap-2 font-mono text-[0.6875rem] whitespace-nowrap"
        >
          <span className="font-semibold text-foreground">{item.symbol}</span>
          <span
            className={item.move >= 0 ? "text-brand-green" : "text-brand-red"}
          >
            {item.move >= 0 ? "▲" : "▼"} {Math.abs(item.move).toFixed(2)}%
          </span>
          <span
            className="size-1 rounded-full bg-brand-gold"
            aria-hidden="true"
          />
        </li>
      ))}
      <li className="font-mono text-[0.625rem] tracking-[0.14em] whitespace-nowrap text-landing-text-muted uppercase">
        Example data
      </li>
    </ul>
  );
}

export function FooterHorizon() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="relative h-28 overflow-hidden sm:h-36">
        <div className="absolute inset-0 [background-image:radial-gradient(var(--landing-dot)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(to_bottom,transparent,black_60%)]" />
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient
              id="footer-horizon-fill"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="var(--brand-gold)"
                stopOpacity="0.28"
              />
              <stop
                offset="100%"
                stopColor="var(--brand-gold)"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          <path
            d={`${LINE} L1440 24 L1440 140 L0 140 Z`}
            fill="url(#footer-horizon-fill)"
          />
          <path
            d={LINE}
            fill="none"
            stroke="var(--brand-gold)"
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="footer-horizon-line"
          />
        </svg>
        <div className="absolute top-[17%] left-[95.8%] -translate-x-1/2 -translate-y-1/2">
          <span className="absolute inset-0 animate-ping rounded-full bg-brand-gold/50 motion-reduce:animate-none" />
          <span className="relative block size-3 rounded-full border-2 border-white bg-brand-gold dark:border-landing-bg" />
        </div>
        <span className="absolute top-[17%] right-[6.5%] -translate-y-1/2 rounded-full bg-brand-charcoal px-3 py-1 text-[0.6875rem] font-semibold whitespace-nowrap text-brand-gold">
          Happy harvesting
        </span>
      </div>

      <div className="flex overflow-hidden border-y border-landing-border py-3">
        <div className="footer-ticker flex">
          <TickerRow />
          <TickerRow />
        </div>
      </div>
    </div>
  );
}
