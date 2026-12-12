import { VisualStage } from "./VisualStage";

const COLUMNS = 34;
const ROWS = 18;
const CELL = 9;
const STEP = 13;
const GRID_X = 40;
const GRID_Y = 82;

const PICKS = [
  { cell: 3 * COLUMNS + 27, symbol: "NORTHWIND", sector: "Capital Goods" },
  { cell: 6 * COLUMNS + 11, symbol: "SAHYADRI", sector: "Chemicals" },
  { cell: 9 * COLUMNS + 30, symbol: "KONKANPH", sector: "Healthcare" },
  { cell: 12 * COLUMNS + 19, symbol: "INDUSPWR", sector: "Power" },
  { cell: 15 * COLUMNS + 6, symbol: "VEDANTSTL", sector: "Metals" },
];

const PICKED = new Set(PICKS.map((pick) => pick.cell));
const LIST_X = 640;
const LIST_WIDTH = 320;
const ROW_HEIGHT = 56;
const LIST_Y = 110;

function cellPosition(cell: number) {
  return { x: GRID_X + (cell % COLUMNS) * STEP, y: GRID_Y + Math.floor(cell / COLUMNS) * STEP };
}

function cellOpacity(cell: number) {
  return 0.06 + ((cell * 53) % 9) / 40;
}

export function UniverseToShortlistVisual({ className }: { className?: string }) {
  return (
    <VisualStage
      label="Thousands of BSE stocks shown as small squares, with a few highlighted in gold and traced to this week's shortlist, using example data"
      className={className}
    >
      <svg viewBox="0 0 1000 440" className="w-full" fill="none">
        <defs>
          <filter id="universe-glow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <text x={GRID_X} y="46" className="fill-muted-foreground font-mono text-[13px] tracking-[0.2em]">
          BSE UNIVERSE · 5,000+ STOCKS
        </text>
        <text x={LIST_X} y="46" className="fill-landing-accent-text font-mono text-[13px] tracking-[0.2em]">
          THIS WEEK · SHORTLIST
        </text>
        <text x="526" y="46" textAnchor="middle" className="fill-muted-foreground font-mono text-[11px] tracking-[0.2em]">
          SCREENED WEEKLY
        </text>

        {Array.from({ length: COLUMNS * ROWS }, (_, cell) => {
          if (PICKED.has(cell)) return null;
          const { x, y } = cellPosition(cell);
          return <rect key={cell} x={x} y={y} width={CELL} height={CELL} fill={`rgb(var(--landing-fg-rgb) / ${cellOpacity(cell)})`} />;
        })}

        {PICKS.map((pick, index) => {
          const { x, y } = cellPosition(pick.cell);
          const startX = x + CELL;
          const startY = y + CELL / 2;
          const rowY = LIST_Y + index * ROW_HEIGHT + ROW_HEIGHT / 2;
          const elbowX = 560 + index * 12;
          return (
            <path
              key={pick.symbol}
              d={`M${startX} ${startY}H${elbowX}V${rowY}H${LIST_X}`}
              className="stroke-landing-accent-text/55"
              strokeWidth="1"
            />
          );
        })}

        <g filter="url(#universe-glow)">
          {PICKS.map((pick) => {
            const { x, y } = cellPosition(pick.cell);
            return <rect key={pick.symbol} x={x} y={y} width={CELL} height={CELL} className="fill-brand-gold" />;
          })}
        </g>

        <rect
          x={LIST_X}
          y={LIST_Y}
          width={LIST_WIDTH}
          height={ROW_HEIGHT * PICKS.length}
          rx="3"
          className="fill-card stroke-landing-accent-text/40"
        />
        {PICKS.map((pick, index) => {
          const top = LIST_Y + index * ROW_HEIGHT;
          return (
            <g key={pick.symbol}>
              {index > 0 && (
                <line x1={LIST_X} x2={LIST_X + LIST_WIDTH} y1={top} y2={top} className="stroke-border" strokeWidth="1" />
              )}
              <text x={LIST_X + 18} y={top + 33} className="fill-muted-foreground font-mono text-[12px] tracking-[0.1em]">
                {String(index + 1).padStart(2, "0")}
              </text>
              <text x={LIST_X + 52} y={top + 27} className="fill-foreground text-[15px] font-semibold">
                {pick.symbol}
              </text>
              <text x={LIST_X + 52} y={top + 44} className="fill-muted-foreground text-[11px]">
                {pick.sector}
              </text>
              <rect x={LIST_X + LIST_WIDTH - 104} y={top + 24} width="7" height="7" className="fill-brand-gold" />
              <text
                x={LIST_X + LIST_WIDTH - 90}
                y={top + 32}
                className="fill-landing-accent-text font-mono text-[11px] tracking-[0.16em]"
              >
                QUALIFIED
              </text>
            </g>
          );
        })}

        <text x={LIST_X + LIST_WIDTH} y="418" textAnchor="end" className="fill-muted-foreground font-mono text-[10px] tracking-[0.2em]">
          EXAMPLE DATA
        </text>
      </svg>
    </VisualStage>
  );
}
