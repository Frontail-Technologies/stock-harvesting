"use client";

import {
  memo,
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { WeeklyStrongBacktestStackedPoint } from "@/features/weekly-strong-backtest";
import {
  backtestBarMetrics,
  buildBacktestBars,
  buildBacktestLayers,
  buildTimeAxisLabels,
  type BacktestLayer,
} from "../lib/backtest-geometry";
import { harvestBarColorForLabel } from "../lib/dashboard-widget-colors";
import { formatMediumDate } from "../lib/format-as-of-date";
import { computeNiceTicks } from "../lib/nice-ticks";

const PLOT_HEIGHT_PX = 262;
const COMPACT_PLOT_HEIGHT_PX = 180;
const COMPACT_WIDTH_PX = 480;
const DIMMED_OPACITY = 0.2;
const MIN_LABEL_SPACING_PX = 64;
const LENS_SIZE_PX = 180;
const LENS_NEIGHBOR_RADIUS = 2;
const LENS_TARGET_BAR_WIDTH_PX = 14;
const LENS_MIN_ZOOM = 2;
const LENS_MAX_ZOOM = 30;

type LensState = {
  index: number;
  sector: string | null;
  pointerX: number;
  pointerY: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function BacktestLens({
  points,
  sectors,
  selectedSector,
  scaleMax,
  ticks,
  width,
  height,
  lens,
}: {
  points: WeeklyStrongBacktestStackedPoint[];
  sectors: string[];
  selectedSector: string | null;
  scaleMax: number;
  ticks: number[];
  width: number;
  height: number;
  lens: LensState;
}) {
  const clipId = useId();
  const radius = LENS_SIZE_PX / 2;
  const { slotWidth, barWidth } = backtestBarMetrics(width, points.length);
  const bars = buildBacktestBars({
    points,
    sectors,
    selectedSector,
    scaleMax,
    width,
    height,
    from: lens.index - LENS_NEIGHBOR_RADIUS,
    to: lens.index + LENS_NEIGHBOR_RADIUS,
  });
  const activeBar = bars.find((bar) => bar.index === lens.index);
  const activeSegment = activeBar?.segments.find(
    (segment) => segment.sector === lens.sector,
  );
  const zoomForReadability = LENS_TARGET_BAR_WIDTH_PX / Math.max(barWidth, 0.5);
  const zoomForFit =
    (LENS_SIZE_PX * 0.85) /
    Math.max(slotWidth * (LENS_NEIGHBOR_RADIUS * 2 + 1), 1);
  const zoom = clamp(
    Math.min(zoomForReadability, zoomForFit),
    LENS_MIN_ZOOM,
    LENS_MAX_ZOOM,
  );
  const toLensX = (x: number) => radius + (x - lens.pointerX) * zoom;
  const toLensY = (y: number) => radius + (y - lens.pointerY) * zoom;
  const left = clamp(
    lens.pointerX - radius,
    0,
    Math.max(width - LENS_SIZE_PX, 0),
  );
  const top = clamp(
    lens.pointerY - radius,
    0,
    Math.max(height - LENS_SIZE_PX, 0),
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute z-20"
      style={{ left, top, width: LENS_SIZE_PX, height: LENS_SIZE_PX }}
    >
      <svg
        width={LENS_SIZE_PX}
        height={LENS_SIZE_PX}
        className="overflow-visible drop-shadow-xl"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx={radius} cy={radius} r={radius - 2} />
          </clipPath>
        </defs>
        <circle
          cx={radius}
          cy={radius}
          r={radius - 1}
          className="fill-card stroke-foreground/15"
          strokeWidth={2}
        />
        <g clipPath={`url(#${clipId})`}>
          {ticks.slice(1).map((tick) => {
            const y = toLensY((1 - tick / scaleMax) * height);
            return (
              <line
                key={tick}
                x1={0}
                x2={LENS_SIZE_PX}
                y1={y}
                y2={y}
                className="stroke-border"
                strokeWidth={1}
              />
            );
          })}
          <line
            x1={0}
            x2={LENS_SIZE_PX}
            y1={toLensY(height)}
            y2={toLensY(height)}
            className="stroke-foreground"
            strokeWidth={1}
          />
          {bars.map((bar) =>
            bar.segments.map((segment) => (
              <rect
                key={`${bar.index}-${segment.sector}`}
                x={toLensX(bar.barX)}
                y={toLensY(segment.y)}
                width={bar.barWidth * zoom}
                height={segment.height * zoom}
                fill={harvestBarColorForLabel(segment.sector)}
                opacity={
                  selectedSector && segment.sector !== selectedSector
                    ? DIMMED_OPACITY
                    : 1
                }
              />
            )),
          )}
          {activeBar && activeSegment && (
            <rect
              x={toLensX(activeBar.barX)}
              y={toLensY(activeSegment.y)}
              width={activeBar.barWidth * zoom}
              height={activeSegment.height * zoom}
              fill="none"
              className="stroke-foreground/80"
              strokeWidth={1.75}
            />
          )}
        </g>
      </svg>
    </div>
  );
}

const BacktestLayers = memo(function BacktestLayers({
  layers,
  selectedSector,
}: {
  layers: BacktestLayer[];
  selectedSector: string | null;
}) {
  return layers.map((layer) => (
    <path
      key={layer.sector}
      d={layer.path}
      fill={harvestBarColorForLabel(layer.sector)}
      opacity={
        selectedSector && layer.sector !== selectedSector ? DIMMED_OPACITY : 1
      }
    />
  ));
});

type BacktestChartProps = {
  points: WeeklyStrongBacktestStackedPoint[];
  sectors: string[];
  selectedSector: string | null;
  activeIndex: number;
  onPreview: (index: number | null, sector: string | null) => void;
  onPick: (index: number) => void;
  onOpen: (index: number) => void;
};

export function BacktestChart({
  points,
  sectors,
  selectedSector,
  activeIndex,
  onPreview,
  onPick,
  onOpen,
}: BacktestChartProps) {
  const [width, setWidth] = useState(0);
  const [lens, setLens] = useState<LensState | null>(null);
  const observerRef = useRef<ResizeObserver | null>(null);
  const plotRef = useCallback((node: HTMLDivElement | null) => {
    observerRef.current?.disconnect();
    observerRef.current = null;
    if (!node) return;
    const observer = new ResizeObserver((entries) => {
      const nextWidth = entries[0]?.contentRect.width;
      if (nextWidth) setWidth(nextWidth);
    });
    observer.observe(node);
    observerRef.current = observer;
  }, []);

  const height =
    width > 0 && width < COMPACT_WIDTH_PX
      ? COMPACT_PLOT_HEIGHT_PX
      : PLOT_HEIGHT_PX;
  const ticks = useMemo(
    () => computeNiceTicks(Math.max(...points.map((point) => point.total), 1)),
    [points],
  );
  const scaleMax = ticks[ticks.length - 1] || 1;
  const layers = useMemo(
    () =>
      buildBacktestLayers({
        points,
        sectors,
        selectedSector,
        scaleMax,
        width,
        height,
      }),
    [points, sectors, selectedSector, scaleMax, width, height],
  );
  const axisLabels = useMemo(
    () =>
      buildTimeAxisLabels(
        points,
        Math.max(3, Math.floor(width / MIN_LABEL_SPACING_PX)),
      ),
    [points, width],
  );

  const activePoint = points[activeIndex];
  const slotWidth = width / Math.max(points.length, 1);

  const locate = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const pointerX = event.clientX - rect.left;
    const pointerY = event.clientY - rect.top;
    const ratio = pointerX / rect.width;
    const index = Math.min(
      Math.max(Math.floor(ratio * points.length), 0),
      points.length - 1,
    );
    const countAtPointer =
      (1 - (event.clientY - rect.top) / rect.height) * scaleMax;
    const order = selectedSector
      ? [
          selectedSector,
          ...sectors.filter((sector) => sector !== selectedSector),
        ]
      : sectors;
    let stackTop = 0;
    for (const sector of order) {
      stackTop +=
        points[index].sectors.find((entry) => entry.sector === sector)?.count ??
        0;
      if (countAtPointer >= 0 && countAtPointer <= stackTop)
        return { index, sector, pointerX, pointerY };
    }
    return { index, sector: null, pointerX, pointerY };
  };

  const lensEnabled = width >= COMPACT_WIDTH_PX;

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") onPick(locate(event).index);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const located = locate(event);
    if (event.pointerType === "mouse") {
      onPreview(located.index, located.sector);
      if (lensEnabled) setLens(located);
    } else {
      onPick(located.index);
    }
  };

  const handlePointerLeave = () => {
    onPreview(null, null);
    setLens(null);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button === 0)
      onOpen(locate(event).index);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = {
      ArrowLeft: activeIndex - 1,
      ArrowRight: activeIndex + 1,
      PageDown: activeIndex - 13,
      PageUp: activeIndex + 13,
      Home: 0,
      End: points.length - 1,
    }[event.key];
    if (target !== undefined) {
      event.preventDefault();
      onPick(Math.min(Math.max(target, 0), points.length - 1));
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen(activeIndex);
    }
  };

  return (
    <div className="relative pr-9">
      <div className="relative" style={{ height }}>
        {ticks.slice(1).map((tick) => (
          <div
            key={tick}
            aria-hidden
            className="absolute left-0 -right-9 border-t border-border"
            style={{ top: `${(1 - tick / scaleMax) * 100}%` }}
          >
            <span className="absolute top-0.5 right-0 text-[0.8125rem] text-muted-foreground tabular-nums">
              {tick}
            </span>
          </div>
        ))}
        <div
          ref={plotRef}
          role="slider"
          tabIndex={0}
          aria-label="Week"
          aria-valuemin={1}
          aria-valuemax={points.length}
          aria-valuenow={activeIndex + 1}
          aria-valuetext={
            activePoint
              ? `${formatMediumDate(activePoint.weekEnding)}, ${activePoint.total} stocks`
              : undefined
          }
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          onKeyDown={handleKeyDown}
          className="absolute inset-0 cursor-crosshair touch-pan-y outline-none select-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <svg aria-hidden width={width} height={height} className="block">
            <BacktestLayers layers={layers} selectedSector={selectedSector} />
            {activePoint && (
              <rect
                x={Math.max(activeIndex * slotWidth + slotWidth / 2 - 1.25, 0)}
                y={0}
                width={2.5}
                height={Math.max(
                  (1 - activePoint.total / scaleMax) * height - 3,
                  6,
                )}
                className="fill-foreground"
              />
            )}
          </svg>
        </div>
        {lens && lensEnabled && (
          <BacktestLens
            points={points}
            sectors={sectors}
            selectedSector={selectedSector}
            scaleMax={scaleMax}
            ticks={ticks}
            width={width}
            height={height}
            lens={lens}
          />
        )}
      </div>
      <div aria-hidden className="relative h-6 border-t border-foreground">
        {axisLabels.map((entry) => (
          <span
            key={entry.key}
            className="absolute top-1 text-[0.8125rem] whitespace-nowrap text-muted-foreground"
            style={{ left: `${entry.leftPct}%` }}
          >
            {entry.label}
          </span>
        ))}
      </div>
    </div>
  );
}
