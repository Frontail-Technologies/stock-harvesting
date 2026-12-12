import { cn } from "@/utils/cn";

const LINE_ART_CANDLES: Array<[number, number, number, number]> = [
  [300, 250, 330, 270], [270, 230, 300, 240], [240, 260, 290, 225], [260, 220, 280, 205],
  [220, 235, 260, 200], [235, 200, 250, 185], [200, 215, 240, 180], [215, 175, 230, 160],
  [175, 190, 210, 150], [190, 150, 200, 135], [150, 165, 185, 130], [165, 125, 175, 110],
];

export function CandleLineArt({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMax slice"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="translate(40 40)">
        {LINE_ART_CANDLES.map(([open, close, low, high], index) => {
          const x = index * 34;
          return (
            <g key={x}>
              <path d={`M${x + 9} ${high}V${low}`} />
              <rect x={x} y={Math.min(open, close)} width="18" height={Math.max(6, Math.abs(open - close))} rx="2" />
            </g>
          );
        })}
        <path d="M0 300C80 280 140 230 200 220S320 160 400 120" strokeWidth="2" opacity="0.8" />
      </g>
      <g transform="translate(830 90)">
        <rect x="0" y="0" width="300" height="230" rx="10" />
        <path d="M0 40h300" />
        <circle cx="22" cy="20" r="5" />
        <circle cx="40" cy="20" r="5" />
        <path d="M24 190l50-40 40 20 56-70 46 26 60-60" strokeWidth="2" />
        <path d="M24 205h252" opacity="0.5" />
        {[60, 110, 160].map((y) => (
          <path key={y} d={`M24 ${y}h252`} opacity="0.25" strokeDasharray="4 8" />
        ))}
        <rect x="180" y="60" width="70" height="150" rx="6" strokeDasharray="5 6" />
      </g>
      <g transform="translate(560 120)">
        <path d="M0 140c30-50 70-60 90-60s60 20 80 0 20-60 60-70" strokeWidth="1.6" />
        <circle cx="230" cy="10" r="8" />
        <path d="M222 10h16M230 2v16" />
        <path d="M40 200h160M40 220h120M40 240h140" opacity="0.5" />
      </g>
      <path
        d="M-20 400c120-26 240 16 360-8s240-36 360 0s240 26 360-6s160-10 200 6"
        strokeWidth="2"
        opacity="0.7"
      />
    </svg>
  );
}
