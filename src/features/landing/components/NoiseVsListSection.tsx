import { buildExampleCandles } from "@/features/marketing-visuals/lib/example-candles";
import { cn } from "@/utils/cn";
import { LandingSectionHeading } from "./LandingSectionHeading";
import { Reveal } from "./Reveal";

const GRID_COLUMNS = 8;
const GRID_ROWS = 6;
const CELL_WIDTH = 60;
const CELL_HEIGHT = 34;
const PICKED = new Set([3, 12, 21, 26, 37, 44]);

const SPARKS = Array.from({ length: GRID_COLUMNS * GRID_ROWS }, (_, index) => {
  const closes = buildExampleCandles(
    22,
    index * 17 + 3,
    PICKED.has(index) ? 0.35 : 1.1,
  ).map((c) => c.close);
  const min = Math.min(...closes);
  const range = Math.max(...closes) - min || 1;
  return closes
    .map((close, point) => {
      const x = 6 + (point / (closes.length - 1)) * (CELL_WIDTH - 12);
      const y = 6 + (1 - (close - min) / range) * (CELL_HEIGHT - 12);
      return `${point === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
});

function SparkGrid({ highlight }: { highlight: boolean }) {
  return (
    <svg
      viewBox={`0 0 ${GRID_COLUMNS * CELL_WIDTH} ${GRID_ROWS * CELL_HEIGHT}`}
      className="h-auto w-full"
      aria-hidden="true"
    >
      {SPARKS.map((path, index) => {
        const column = index % GRID_COLUMNS;
        const row = Math.floor(index / GRID_COLUMNS);
        const picked = highlight && PICKED.has(index);
        return (
          <g
            key={index}
            transform={`translate(${column * CELL_WIDTH} ${row * CELL_HEIGHT})`}
          >
            {picked && (
              <rect
                x={2}
                y={2}
                width={CELL_WIDTH - 4}
                height={CELL_HEIGHT - 4}
                rx={4}
                fill="var(--marketing-scan-band)"
                stroke="var(--brand-gold)"
                strokeWidth={1}
              />
            )}
            <path
              d={path}
              fill="none"
              stroke={picked ? "var(--brand-gold)" : "currentColor"}
              strokeWidth={picked ? 1.6 : 1}
              strokeLinejoin="round"
              opacity={highlight && !picked ? 0.18 : picked ? 1 : 0.55}
            />
          </g>
        );
      })}
    </svg>
  );
}

const PANELS = [
  {
    highlight: false,
    label: "By hand",
    caption: "Every chart asks for the same attention.",
  },
  {
    highlight: true,
    label: "With Stock Harvesting",
    caption: "The few that qualified this week stand out.",
  },
];

export function NoiseVsListSection() {
  return (
    <section
      id="why"
      className="landing-section relative"
      aria-labelledby="why-heading"
    >
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <LandingSectionHeading
          id="why-heading"
          eyebrow="01 / Why a weekly list"
          title={["Stop opening ", "chart after chart", "."]}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {PANELS.map((panel, index) => (
            <Reveal key={panel.label} delay={0.08 + index * 0.08}>
              <figure
                className={cn(
                  "rounded-2xl border bg-card p-5 sm:p-6",
                  panel.highlight
                    ? "border-brand-gold/40"
                    : "border-landing-border",
                )}
              >
                <div className="text-landing-text-secondary">
                  <SparkGrid highlight={panel.highlight} />
                </div>
                <figcaption className="mt-5">
                  <span
                    className={cn(
                      "font-mono text-xs tracking-[0.18em] uppercase",
                      panel.highlight
                        ? "text-landing-accent-text"
                        : "text-muted-foreground",
                    )}
                  >
                    {panel.label}
                  </span>
                  <span className="mt-1 block text-base text-foreground">
                    {panel.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
