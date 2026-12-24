const WHEAT: Array<{ x: number; scale: number; lean: number }> = [
  { x: 120, scale: 1, lean: -6 },
  { x: 150, scale: 0.8, lean: 4 },
  { x: 178, scale: 1.1, lean: -2 },
  { x: 430, scale: 0.75, lean: 5 },
  { x: 455, scale: 0.95, lean: -4 },
  { x: 1090, scale: 0.85, lean: 3 },
  { x: 1115, scale: 1.05, lean: -5 },
  { x: 1430, scale: 1, lean: 4 },
  { x: 1458, scale: 0.8, lean: -3 },
  { x: 1484, scale: 1.15, lean: 2 },
];

const CANDLES: Array<{
  x: number;
  base: number;
  body: number;
  wick: number;
  up: boolean;
}> = [
  { x: 270, base: 150, body: 26, wick: 10, up: true },
  { x: 290, base: 150, body: 18, wick: 8, up: false },
  { x: 310, base: 150, body: 34, wick: 12, up: true },
  { x: 330, base: 150, body: 44, wick: 10, up: true },
  { x: 1250, base: 152, body: 22, wick: 9, up: true },
  { x: 1270, base: 152, body: 30, wick: 11, up: true },
  { x: 1290, base: 152, body: 16, wick: 7, up: false },
  { x: 1310, base: 152, body: 40, wick: 12, up: true },
];

function Wheat({ x, scale, lean }: { x: number; scale: number; lean: number }) {
  const grains = [0, 1, 2, 3, 4];
  return (
    <g transform={`translate(${x} 150) scale(${scale}) rotate(${lean})`}>
      <path
        d="M0 0 C 1 -18, 0 -34, 0 -52"
        fill="none"
        className="stroke-[#c9971a] dark:stroke-[#8a6a1f]"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M0 -20 C -8 -24, -12 -30, -12 -36"
        fill="none"
        className="stroke-[#c9971a] dark:stroke-[#8a6a1f]"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {grains.map((index) => (
        <g key={index}>
          <ellipse
            cx={-3.2}
            cy={-54 - index * 6}
            rx="2.6"
            ry="4.4"
            transform={`rotate(-24 -3.2 ${-54 - index * 6})`}
            className="fill-brand-gold"
          />
          <ellipse
            cx={3.2}
            cy={-56 - index * 6}
            rx="2.6"
            ry="4.4"
            transform={`rotate(24 3.2 ${-56 - index * 6})`}
            className="fill-brand-gold"
          />
        </g>
      ))}
      <ellipse cx="0" cy="-86" rx="2.4" ry="4.6" className="fill-brand-gold" />
    </g>
  );
}

function Candle({
  x,
  base,
  body,
  wick,
  up,
}: {
  x: number;
  base: number;
  body: number;
  wick: number;
  up: boolean;
}) {
  const top = base - body;
  return (
    <g
      className={
        up
          ? "fill-brand-green stroke-brand-green"
          : "fill-brand-red stroke-brand-red"
      }
    >
      <line
        x1={x}
        x2={x}
        y1={top - wick}
        y2={base}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect
        x={x - 5}
        y={top}
        width="10"
        height={body - 2}
        rx="2"
        stroke="none"
      />
    </g>
  );
}

export function FooterScene() {
  return (
    <div className="relative h-36 overflow-hidden sm:h-44" aria-hidden="true">
      <svg
        viewBox="0 0 1600 180"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="footer-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopOpacity="0" className="[stop-color:#fdf0c8] dark:[stop-color:#1c2015]" />
            <stop
              offset="100%"
              className="[stop-color:#fdf0c8] dark:[stop-color:#1c2015]"
            />
          </linearGradient>
        </defs>
        <rect width="1600" height="180" fill="url(#footer-sky)" />

        <circle
          cx="1180"
          cy="58"
          r="34"
          className="fill-brand-gold"
          opacity="0.22"
        />
        <circle
          cx="1180"
          cy="58"
          r="22"
          className="fill-brand-gold"
          opacity="0.35"
        />

        <path
          d="M560 34 l7 5 l7 -5 M600 24 l6 4 l6 -4 M980 40 l7 5 l7 -5"
          fill="none"
          className="stroke-landing-text-muted"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        <path
          d="M0 120 C 180 86, 340 92, 520 112 C 700 132, 860 96, 1040 102 C 1220 108, 1380 84, 1600 104 L1600 180 L0 180 Z"
          className="fill-[#f8e3a0] dark:fill-[#262b1c]"
        />
        <path
          d="M0 146 C 220 128, 420 132, 640 144 C 860 156, 1080 130, 1300 136 C 1440 140, 1520 146, 1600 142 L1600 180 L0 180 Z"
          className="fill-[#f3d06a] dark:fill-[#2f351f]"
        />

        {CANDLES.map((candle) => (
          <Candle key={candle.x} {...candle} />
        ))}
        {WHEAT.map((stalk) => (
          <Wheat key={stalk.x} {...stalk} />
        ))}

        <path
          d="M0 164 C 400 156, 1200 158, 1600 162 L1600 180 L0 180 Z"
          className="fill-[#ffffff] dark:fill-[#151812]"
        />
      </svg>

      <div className="absolute inset-x-0 top-6 flex justify-center sm:top-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-charcoal px-4 py-1.5 text-sm font-bold text-brand-gold shadow-[0_3px_0_0_var(--brand-gold)]">
          <span aria-hidden="true">🌾</span>
          Happy harvesting
          <span aria-hidden="true">🌾</span>
        </span>
      </div>
    </div>
  );
}
