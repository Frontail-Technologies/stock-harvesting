"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";
import { Check } from "lucide-react";
import type { IChartApi, Logical } from "lightweight-charts";
import { useCurrency } from "@/features/currency";
import type { Candle } from "@/types/market";
import { formatCompactVolume } from "@/utils/formatters";
import { createDrawingBase } from "../hooks/use-scanner-drawing-state";
import type { ScannerPriceSeries } from "../hooks/use-lightweight-candlestick-chart";
import {
  freehandDrawingTools,
  pointDrawingTools,
  textEditorTools,
  twoPointDrawingTools,
} from "../tools/drawing-tool-config";
import {
  DEFAULT_CURSOR_TOOL,
  isCursorTool,
} from "../tools/cursor-tool-config";
import {
  defaultDrawingStyle,
  drawingStrokeWidths,
  resolveDrawingStyle,
  withAlpha,
} from "../tools/drawing-style-config";
import {
  getTextToolVisual,
  type TextToolVisual,
} from "../tools/text-tool-style-config";
import type {
  DrawingController,
  DrawingElement,
  DrawingPoint,
  DrawingStyle,
  DrawingToolId,
  FreehandDrawing,
  SinglePointDrawing,
  TextDrawing,
  TwoPointDrawing,
  MeasurementState,
} from "../types";
import { DrawingStyleToolbar } from "./DrawingStyleToolbar";

type DrawingOverlayProps = {
  chart: IChartApi;
  series: ScannerPriceSeries;
  containerRef: RefObject<HTMLDivElement | null>;
  candleTimes: string[];
  candles: Candle[];
  drawing: DrawingController;
  exchange: string;
};

type ScreenPoint = {
  x: number;
  y: number;
};
type MarkerDrawingType =
  | "arrow-mark-left"
  | "arrow-mark-right"
  | "arrow-mark-up"
  | "arrow-mark-down"
  | "flag-mark"
  | "pin";

type MarkerDrawing = SinglePointDrawing & {
  type: MarkerDrawingType;
};

type DragState =
  | {
      kind: "create";
      tool: DrawingToolId;
      start: DrawingPoint;
      origin: ScreenPoint;
    }
  | {
      kind: "freehand";
      tool: FreehandDrawing["type"];
      points: DrawingPoint[];
      origin: ScreenPoint;
      lastScreen: ScreenPoint;
    }
  | {
      kind: "move";
      id: string;
      original: DrawingElement;
      origin: ScreenPoint;
    }
  | {
      kind: "handle";
      id: string;
      handle: "start" | "end" | "point";
      original: DrawingElement;
    }
  | {
      kind: "measurement";
      mode: "move" | "start" | "end";
      original: MeasurementState;
      origin: ScreenPoint;
    };

type TextEditorState = {
  tool: TextDrawing["type"];
  point: DrawingPoint;
  x: number;
  y: number;
  value: string;
};

const SELECTED_STROKE = "var(--scanner-handle-stroke)";
const DRAFT_STROKE = "#facc15";
const HIT_STROKE = "rgba(255, 255, 255, 0)";
const MEASUREMENT_UP_COLOR = "#00d084";
const MEASUREMENT_DOWN_COLOR = "#ff4d67";
const defaultMeasurementStyle: DrawingStyle = {
  ...defaultDrawingStyle,
  strokeColor: MEASUREMENT_DOWN_COLOR,
  fillColor: MEASUREMENT_DOWN_COLOR,
  strokeWidth: 1,
  fillOpacity: 0.16,
  fontSize: 12,
};
type PriceFormatter = (value: number) => string;

function getDefaultMeasurementStyle(start: DrawingPoint, end: DrawingPoint): DrawingStyle {
  const color = end.price >= start.price ? MEASUREMENT_UP_COLOR : MEASUREMENT_DOWN_COLOR;
  return {
    ...defaultMeasurementStyle,
    strokeColor: color,
    fillColor: color,
  };
}

function normalizeTime(time: unknown): string | null {
  if (typeof time === "string") return time;
  if (typeof time === "number") {
    return new Date(time * 1000).toISOString().slice(0, 10);
  }
  if (time && typeof time === "object") {
    const value = time as { year?: number; month?: number; day?: number };
    if (value.year && value.month && value.day) {
      return `${value.year}-${String(value.month).padStart(2, "0")}-${String(
        value.day
      ).padStart(2, "0")}`;
    }
  }
  return null;
}

function distance(a: ScreenPoint, b: ScreenPoint) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function clampPointToViewport(point: ScreenPoint, width: number, height: number): ScreenPoint {
  return { x: clamp(point.x, 0, width), y: clamp(point.y, 0, height) };
}

// SVG strokes render centered on their coordinate, so a shape whose edge is
// clamped to exactly 0/width/height still has half its stroke (and any
// handle circle whose center sits there) cut off by the SVG's own clip
// bounds. MEASUREMENT_SAFE_INSET_PX is the pixel margin the Measure
// rectangle's rendered footprint needs from that clip edge to always stay
// fully visible: half the thickest stroke width the style toolbar allows,
// or the handle circle's own radius (see the `r={5}` start/end handles in
// MeasurementElementView below) - whichever reaches further from the
// anchor point. Conservative on purpose (based on the max supported stroke,
// not the current one) so it stays correct at every width without needing
// to thread the live style into the positioning math.
const MEASUREMENT_HANDLE_RADIUS_PX = 5;
const MEASUREMENT_MAX_STROKE_WIDTH_PX = Math.max(...drawingStrokeWidths);
const MEASUREMENT_SAFE_INSET_PX = Math.max(
  MEASUREMENT_MAX_STROKE_WIDTH_PX / 2,
  MEASUREMENT_HANDLE_RADIUS_PX
);

type SafeBounds = { left: number; top: number; right: number; bottom: number };

// Insets a width/height pane into the safe area a shape's rendered
// footprint must stay within - guards against the inset exceeding half the
// pane on a very narrow/short viewport (rather than producing an inverted,
// negative-size range).
function computeSafeBounds(width: number, height: number, inset: number): SafeBounds {
  const horizontalInset = Math.min(inset, width / 2);
  const verticalInset = Math.min(inset, height / 2);
  return {
    left: horizontalInset,
    top: verticalInset,
    right: Math.max(horizontalInset, width - horizontalInset),
    bottom: Math.max(verticalInset, height - verticalInset),
  };
}

function clampPointToBounds(point: ScreenPoint, bounds: SafeBounds): ScreenPoint {
  return {
    x: clamp(point.x, bounds.left, bounds.right),
    y: clamp(point.y, bounds.top, bounds.bottom),
  };
}

// Clamps a proposed pixel drag delta so the ENTIRE bounding box of
// `screenPoints` (the shape's true on-screen bounds, in its ORIGINAL,
// pre-drag position) stays inside `bounds` after the delta is applied.
// This only governs the ephemeral pixel delta produced by an active user
// drag - it never touches stored market/time coordinates directly, so a
// chart pan/zoom later making the same drawing partially off-screen is
// unaffected (that's expected, not a bug: see DrawingOverlay's
// pointer-move handler, which invokes this only for an active "move" drag,
// never for pan/zoom-driven recalculation).
//
// If the shape's ORIGINAL position was already outside `bounds` (e.g. a
// measurement saved before this fix existed), minDelta/maxDelta below is
// still well-defined - it evaluates to whatever delta is needed to bring
// that edge exactly onto the bounds, which clamp() then honors immediately
// on the very first pointer-move event of the drag, normalizing the shape
// into the safe area rather than assuming it started valid.
function clampMoveDelta(
  screenPoints: ScreenPoint[],
  deltaX: number,
  deltaY: number,
  bounds: SafeBounds
): { x: number; y: number } {
  const minX = Math.min(...screenPoints.map((point) => point.x));
  const maxX = Math.max(...screenPoints.map((point) => point.x));
  const minY = Math.min(...screenPoints.map((point) => point.y));
  const maxY = Math.max(...screenPoints.map((point) => point.y));

  return {
    x: clamp(deltaX, bounds.left - minX, bounds.right - maxX),
    y: clamp(deltaY, bounds.top - minY, bounds.bottom - maxY),
  };
}

const TOOLBAR_VIEWPORT_MARGIN_PX = 12;
const TOOLBAR_SIDE_GAP_PX = 12;

// Places the floating style toolbar beside the selected drawing/measurement
// instead of above it: right first, then left, then clamped inside the
// usable pane if neither side fits (e.g. a drawing spanning most of the
// width, or a narrow mobile viewport). Bounds are computed from screen
// points already clamped into the pane - this only affects where the
// (purely visual, ephemeral) toolbar renders, never the drawing's actual
// market coordinates, so a point currently panned off-screen still yields a
// reachable toolbar anchored to the nearest visible edge.
function computeSideToolbarPosition(
  screenPoints: ScreenPoint[],
  toolbarWidth: number,
  toolbarHeight: number,
  viewportWidth: number,
  viewportHeight: number
): { x: number; y: number } {
  const anchors = screenPoints.map((point) => clampPointToViewport(point, viewportWidth, viewportHeight));
  const minX = Math.min(...anchors.map((point) => point.x));
  const minY = Math.min(...anchors.map((point) => point.y));
  const maxX = Math.max(...anchors.map((point) => point.x));
  const maxY = Math.max(...anchors.map((point) => point.y));

  const maxLeft = Math.max(
    TOOLBAR_VIEWPORT_MARGIN_PX,
    viewportWidth - toolbarWidth - TOOLBAR_VIEWPORT_MARGIN_PX
  );
  const y = clamp(
    (minY + maxY) / 2 - toolbarHeight / 2,
    TOOLBAR_VIEWPORT_MARGIN_PX,
    Math.max(TOOLBAR_VIEWPORT_MARGIN_PX, viewportHeight - toolbarHeight - TOOLBAR_VIEWPORT_MARGIN_PX)
  );

  const rightX = maxX + TOOLBAR_SIDE_GAP_PX;
  if (rightX <= maxLeft) {
    return { x: rightX, y };
  }

  const leftX = minX - TOOLBAR_SIDE_GAP_PX - toolbarWidth;
  if (leftX >= TOOLBAR_VIEWPORT_MARGIN_PX) {
    return { x: leftX, y };
  }

  return { x: clamp(rightX, TOOLBAR_VIEWPORT_MARGIN_PX, maxLeft), y };
}

// The drawable area must exclude the right price scale and bottom time
// scale. pointToScreen/screenToDrawingPoint below are pure chart-API calls
// (timeScale().logicalToCoordinate, series.priceToCoordinate) with no DOM
// involved, so the plot bounds used for clamping have to come from that
// same chart-internal coordinate system too - not a DOM container rect,
// which is a different space and doesn't reliably agree with it.
// timeScale().width() is exactly the horizontal plot width (it already
// excludes the price scale column by definition), and paneSize().height is
// the vertical plot height (excludes the time scale strip below it).
function getDrawingOverlaySize(chart: IChartApi, container: HTMLDivElement) {
  try {
    const width = chart.timeScale().width();
    const height = chart.paneSize().height;
    if (Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0) {
      return { width, height };
    }
  } catch {
  }

  try {
    const paneSize = chart.paneSize();
    if (
      Number.isFinite(paneSize.width) &&
      Number.isFinite(paneSize.height) &&
      paneSize.width > 0 &&
      paneSize.height > 0
    ) {
      return {
        width: paneSize.width,
        height: paneSize.height,
      };
    }
  } catch {
  }

  return {
    width: container.clientWidth,
    height: container.clientHeight,
  };
}

function isTwoPointDrawing(drawing: DrawingElement): drawing is TwoPointDrawing {
  return "start" in drawing && "end" in drawing;
}

function isFreehandDrawing(drawing: DrawingElement): drawing is FreehandDrawing {
  return (
    (drawing.type === "brush" || drawing.type === "pencil") &&
    "points" in drawing &&
    Array.isArray(drawing.points)
  );
}

function isTextDrawing(drawing: DrawingElement): drawing is TextDrawing {
  return (
    drawing.type === "text" ||
    drawing.type === "anchored-text" ||
    drawing.type === "note" ||
    drawing.type === "anchored-note" ||
    drawing.type === "comment" ||
    drawing.type === "signpost" ||
    drawing.type === "callout" ||
    drawing.type === "price-note"
  );
}

function isMarkerDrawing(drawing: DrawingElement): drawing is MarkerDrawing {
  return (
    drawing.type === "arrow-mark-left" ||
    drawing.type === "arrow-mark-right" ||
    drawing.type === "arrow-mark-up" ||
    drawing.type === "arrow-mark-down" ||
    drawing.type === "flag-mark" ||
    drawing.type === "pin"
  );
}

function isTextLikeDrawing(drawing: DrawingElement) {
  return isTextDrawing(drawing) || drawing.type === "price-label" || isMarkerDrawing(drawing);
}

function splitTextLines(text: string) {
  return text.split(/\r?\n/).map((line) => line || " ");
}

function labelBetween(start: ScreenPoint, end: ScreenPoint) {
  return {
    x: (start.x + end.x) / 2,
    y: (start.y + end.y) / 2,
  };
}

function rotatedRectanglePoints(start: ScreenPoint, end: ScreenPoint) {
  const center = labelBetween(start, end);
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.max(Math.hypot(dx, dy), 1);
  const ux = dx / length;
  const uy = dy / length;
  const px = -uy;
  const py = ux;
  const halfWidth = length / 2;
  const halfHeight = Math.max(12, Math.min(70, length * 0.28));

  return [
    {
      x: center.x - ux * halfWidth - px * halfHeight,
      y: center.y - uy * halfWidth - py * halfHeight,
    },
    {
      x: center.x + ux * halfWidth - px * halfHeight,
      y: center.y + uy * halfWidth - py * halfHeight,
    },
    {
      x: center.x + ux * halfWidth + px * halfHeight,
      y: center.y + uy * halfWidth + py * halfHeight,
    },
    {
      x: center.x - ux * halfWidth + px * halfHeight,
      y: center.y - uy * halfWidth + py * halfHeight,
    },
  ];
}

function pointsToString(points: ScreenPoint[]) {
  return points.map((point) => `${point.x},${point.y}`).join(" ");
}

function curvedPath(start: ScreenPoint, end: ScreenPoint, bend = 0.28) {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const control = {
    x: start.x + dx * 0.5 - dy * bend,
    y: start.y + dy * 0.5 + dx * bend,
  };

  return `M ${start.x} ${start.y} Q ${control.x} ${control.y} ${end.x} ${end.y}`;
}

function polylinePoints(start: ScreenPoint, end: ScreenPoint) {
  const mid = labelBetween(start, end);
  return [
    start,
    { x: mid.x, y: start.y + (end.y - start.y) * 0.18 },
    { x: mid.x, y: end.y - (end.y - start.y) * 0.18 },
    end,
  ];
}

function freehandPath(points: ScreenPoint[]) {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  if (points.length === 2) {
    return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
  }

  const [first, ...rest] = points;
  let path = `M ${first.x} ${first.y}`;

  for (let index = 0; index < rest.length - 1; index += 1) {
    const current = rest[index];
    const next = rest[index + 1];
    const midpoint = {
      x: (current.x + next.x) / 2,
      y: (current.y + next.y) / 2,
    };

    path += ` Q ${current.x} ${current.y} ${midpoint.x} ${midpoint.y}`;
  }

  const last = rest[rest.length - 1];
  return `${path} L ${last.x} ${last.y}`;
}

function getDayDiff(start: string, end: string) {
  const startDate = new Date(`${start}T00:00:00Z`).getTime();
  const endDate = new Date(`${end}T00:00:00Z`).getTime();
  if (!Number.isFinite(startDate) || !Number.isFinite(endDate)) return 0;
  return Math.abs(Math.round((endDate - startDate) / 86_400_000));
}

function buildTwoPointLabel(drawing: TwoPointDrawing) {
  const days = getDayDiff(drawing.start.time, drawing.end.time);
  const bars = Math.max(1, Math.round(days / 7));
  const priceChange = drawing.end.price - drawing.start.price;
  const pricePct =
    drawing.start.price === 0 ? 0 : (priceChange / drawing.start.price) * 100;

  if (drawing.type === "date-range") return `${bars} bars`;
  if (drawing.type === "price-range") return `${pricePct.toFixed(2)}%`;
  if (drawing.type === "date-price-range") {
    return `${pricePct.toFixed(2)}% | ${bars} bars`;
  }
  return "";
}

function createTwoPointDrawing(
  tool: DrawingToolId,
  start: DrawingPoint,
  end: DrawingPoint
): DrawingElement | null {
  if (!twoPointDrawingTools.has(tool)) return null;
  return {
    ...createDrawingBase(),
    type: tool as TwoPointDrawing["type"],
    start,
    end,
  };
}

function createFreehandDrawing(
  tool: DrawingToolId,
  points: DrawingPoint[]
): FreehandDrawing | null {
  if (!freehandDrawingTools.has(tool) || points.length === 0) return null;

  return {
    ...createDrawingBase(),
    type: tool as FreehandDrawing["type"],
    points,
  };
}

function createPointDrawing(
  tool: DrawingToolId,
  point: DrawingPoint,
  formatPrice: PriceFormatter,
  text?: string
): DrawingElement | null {
  if (tool === "horizontal-line" || tool === "vertical-line") {
    return { ...createDrawingBase(), type: tool, point };
  }
  if (
    tool === "price-label" ||
    tool === "arrow-mark-left" ||
    tool === "arrow-mark-right" ||
    tool === "arrow-mark-up" ||
    tool === "arrow-mark-down" ||
    tool === "flag-mark" ||
    tool === "pin"
  ) {
    return {
      ...createDrawingBase(),
      type: tool,
      point,
      text: text ?? (tool === "price-label" ? formatPrice(point.price) : undefined),
    };
  }
  return null;
}

function defaultTextValue(
  tool: TextDrawing["type"],
  point: DrawingPoint,
  formatPrice: PriceFormatter
) {
  return tool === "price-note" ? formatPrice(point.price) : "";
}

function createTextDrawing(
  tool: TextDrawing["type"],
  point: DrawingPoint,
  text: string
): TextDrawing {
  return {
    ...createDrawingBase(),
    type: tool,
    point,
    text,
  };
}

type DrawingPointerHandler = (
  event: ReactPointerEvent<SVGGElement | SVGCircleElement>,
  item: DrawingElement,
  handle?: "start" | "end" | "point"
) => void;

function DrawingLabel({
  x,
  y,
  text,
}: {
  x: number;
  y: number;
  text: string;
}) {
  if (!text) return null;
  const width = Math.max(56, text.length * 6 + 14);

  return (
    <g pointerEvents="none">
      <rect
        x={x - width / 2}
        y={y - 24}
        width={width}
        height={20}
        rx={4}
        fill="var(--scanner-toolbar-bg)"
        stroke="var(--scanner-toolbar-border)"
      />
      <text
        x={x}
        y={y - 10}
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize={11}
        fontWeight={600}
      >
        {text}
      </text>
    </g>
  );
}

function getTextToneColor(style: DrawingStyle, tone: TextToolVisual["textTone"]) {
  if (tone === "dark") return "#020617";
  if (tone === "light") return "#f8fafc";
  return style.strokeColor;
}

function getTextBlockMetrics(
  lines: string[],
  style: DrawingStyle,
  visual: TextToolVisual
) {
  const lineHeight = Math.max(style.fontSize * 1.24, style.fontSize + 4);
  const textWidth =
    Math.max(...lines.map((line) => line.length), 1) * style.fontSize * 0.58;

  return {
    lineHeight,
    textWidth,
    width: Math.max(visual.minWidth, textWidth + visual.paddingX * 2),
    height: lines.length * lineHeight + visual.paddingY * 2,
  };
}

function renderTextSpans({
  id,
  lines,
  x,
  y,
  lineHeight,
  fill,
  fontSize,
  fontWeight,
  textAnchor = "start",
}: {
  id: string;
  lines: string[];
  x: number;
  y: number;
  lineHeight: number;
  fill: string;
  fontSize: number;
  fontWeight: number;
  textAnchor?: "start" | "middle";
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontSize={fontSize}
      fontWeight={fontWeight}
      textAnchor={textAnchor}
      xmlSpace="preserve"
    >
      {lines.map((line, index) => (
        <tspan
          key={`${id}-line-${index}`}
          x={x}
          dy={index === 0 ? 0 : lineHeight}
        >
          {line}
        </tspan>
      ))}
    </text>
  );
}

function TextDrawingView({
  item,
  point,
  style,
  handles,
  onPointerDown,
}: {
  item: TextDrawing;
  point: ScreenPoint;
  style: DrawingStyle;
  handles: ReactNode;
  onPointerDown: DrawingPointerHandler;
}) {
  const visual = getTextToolVisual(item.type);
  const lines = splitTextLines(item.text);
  const metrics = getTextBlockMetrics(lines, style, visual);
  const stroke = withAlpha(style.strokeColor, visual.strokeAlpha);
  const textFill = getTextToneColor(style, visual.textTone);
  const strokeWidth = Math.max(1, style.strokeWidth);
  const textBaseline = visual.paddingY + style.fontSize;

  if (visual.shape === "plain") {
    const hitWidth = Math.max(metrics.textWidth, 18) + 10;
    const hitHeight = lines.length * metrics.lineHeight + 8;

    return (
      <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
        <rect
          x={point.x - 5}
          y={point.y - style.fontSize - 5}
          width={hitWidth}
          height={hitHeight}
          fill={HIT_STROKE}
          pointerEvents="all"
        />
        {renderTextSpans({
          id: item.id,
          lines,
          x: point.x,
          y: point.y,
          lineHeight: metrics.lineHeight,
          fill: textFill,
          fontSize: style.fontSize,
          fontWeight: visual.fontWeight,
        })}
        {handles}
      </g>
    );
  }

  if (visual.shape === "anchored") {
    const textX = point.x + visual.offsetX;
    const textY = point.y + visual.offsetY;
    const hitWidth = Math.max(metrics.textWidth, 18) + 10;
    const hitHeight = lines.length * metrics.lineHeight + 8;

    return (
      <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
        <line
          x1={point.x}
          y1={point.y}
          x2={textX - 6}
          y2={textY - style.fontSize * 0.35}
          stroke={stroke}
          strokeDasharray="3 3"
          strokeWidth={Math.max(1, style.strokeWidth)}
        />
        <circle
          cx={point.x}
          cy={point.y}
          r={3}
          fill="var(--scanner-handle-fill)"
          stroke={stroke}
        />
        <rect
          x={textX - 5}
          y={textY - style.fontSize - 5}
          width={hitWidth}
          height={hitHeight}
          fill={HIT_STROKE}
          pointerEvents="all"
        />
        {renderTextSpans({
          id: item.id,
          lines,
          x: textX,
          y: textY,
          lineHeight: metrics.lineHeight,
          fill: textFill,
          fontSize: style.fontSize,
          fontWeight: visual.fontWeight,
        })}
        {handles}
      </g>
    );
  }

  const boxX = point.x + visual.offsetX;
  const boxY = point.y + visual.offsetY;
  const boxFill =
    visual.shape === "comment"
      ? "var(--scanner-toolbar-bg)"
      : withAlpha(style.fillColor, visual.fillAlpha);
  const textX =
    visual.shape === "price-note"
      ? boxX + visual.paddingX + 8
      : boxX + visual.paddingX;
  const textY = boxY + textBaseline;
  const tailX = clamp(point.x, boxX + 14, boxX + metrics.width - 14);
  const tailY =
    point.y >= boxY + metrics.height / 2 ? boxY + metrics.height : boxY;
  const signpostX = boxX + metrics.width / 2;
  const signpostY = boxY + metrics.height;

  return (
    <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
      {visual.shape === "anchored-note" && (
        <>
          <line
            x1={point.x}
            y1={point.y}
            x2={boxX}
            y2={boxY + metrics.height}
            stroke={stroke}
            strokeDasharray="3 3"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={point.x}
            cy={point.y}
            r={3}
            fill="var(--scanner-handle-fill)"
            stroke={stroke}
          />
        </>
      )}

      {(visual.shape === "comment" || visual.shape === "callout") && (
        <path
          d={`M ${tailX - 7} ${tailY} L ${point.x} ${point.y} L ${
            tailX + 9
          } ${tailY} Z`}
          fill={boxFill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
      )}

      {visual.shape === "signpost" && (
        <>
          <line
            x1={signpostX}
            y1={signpostY}
            x2={point.x}
            y2={point.y}
            stroke={stroke}
            strokeWidth={strokeWidth}
          />
          <circle cx={point.x} cy={point.y} r={3} fill={stroke} />
        </>
      )}

      {visual.shape === "price-note" ? (
        <>
          <line
            x1={point.x}
            y1={point.y}
            x2={boxX}
            y2={boxY + metrics.height / 2}
            stroke={stroke}
            strokeWidth={strokeWidth}
          />
          <path
            d={`M ${boxX + 9} ${boxY} H ${boxX + metrics.width} V ${
              boxY + metrics.height
            } H ${boxX + 9} L ${boxX} ${boxY + metrics.height / 2} Z`}
            fill={boxFill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <circle
            cx={boxX + 9}
            cy={boxY + metrics.height / 2}
            r={2.2}
            fill="var(--scanner-handle-fill)"
          />
        </>
      ) : (
        <rect
          x={boxX}
          y={boxY}
          width={metrics.width}
          height={metrics.height}
          rx={visual.radius}
          fill={boxFill}
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      )}

      {(visual.shape === "note" || visual.shape === "anchored-note") && (
        <path
          d={`M ${boxX + metrics.width - 14} ${boxY} H ${
            boxX + metrics.width
          } V ${boxY + 14} Z`}
          fill={withAlpha(style.strokeColor, 0.26)}
          stroke={stroke}
          strokeWidth={Math.max(0.75, strokeWidth * 0.6)}
          strokeLinejoin="round"
        />
      )}

      {visual.shape === "signpost" && (
        <line
          x1={boxX + 8}
          y1={boxY + metrics.height}
          x2={boxX + metrics.width - 8}
          y2={boxY + metrics.height}
          stroke="var(--foreground)"
          strokeOpacity={0.28}
          strokeWidth={2}
        />
      )}

      {renderTextSpans({
        id: item.id,
        lines,
        x: textX,
        y: textY,
        lineHeight: metrics.lineHeight,
        fill: textFill,
        fontSize: style.fontSize,
        fontWeight: visual.fontWeight,
      })}
      {handles}
    </g>
  );
}

function DrawingElementView({
  item,
  size,
  selectedDrawingId,
  draftDrawingId,
  pointToScreen,
  formatPrice,
  onPointerDown,
}: {
  item: DrawingElement;
  size: { width: number; height: number };
  selectedDrawingId: string | null;
  draftDrawingId: string | null;
  pointToScreen: (point: DrawingPoint) => ScreenPoint | null;
  formatPrice: PriceFormatter;
  onPointerDown: DrawingPointerHandler;
}) {
  const isDraft = item.id === draftDrawingId;
  const selected = item.id === selectedDrawingId;
  const style = resolveDrawingStyle(item);
  const stroke = isDraft ? DRAFT_STROKE : style.strokeColor;
  const common = {
    stroke,
    strokeWidth: style.strokeWidth,
    vectorEffect: "non-scaling-stroke" as const,
  };
  const handleAnchors =
    selected && !item.locked
      ? isTwoPointDrawing(item)
        ? [
            { handle: "start" as const, point: item.start },
            { handle: "end" as const, point: item.end },
          ]
        : isFreehandDrawing(item)
          ? []
          : [{ handle: "point" as const, point: item.point }]
      : [];

  const handles = handleAnchors.map((anchor) => {
    const screenPoint = pointToScreen(anchor.point);
    if (!screenPoint) return null;

    return (
      <g key={`${item.id}-${anchor.handle}`}>
        <circle
          cx={screenPoint.x}
          cy={screenPoint.y}
          r={22}
          fill="transparent"
          className="sm:hidden"
          pointerEvents="all"
          onPointerDown={(event) => onPointerDown(event, item, anchor.handle)}
        />
        <circle
          cx={screenPoint.x}
          cy={screenPoint.y}
          r={6}
          fill="var(--scanner-handle-fill)"
          stroke={SELECTED_STROKE}
          strokeWidth={2}
          pointerEvents="auto"
          onPointerDown={(event) => onPointerDown(event, item, anchor.handle)}
        />
      </g>
    );
  });

  if (isTwoPointDrawing(item)) {
    const start = pointToScreen(item.start);
    const end = pointToScreen(item.end);
    if (!start || !end) return null;

    if (item.type === "highlighter") {
      return (
        <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
          <line
            x1={start.x}
            y1={start.y}
            x2={end.x}
            y2={end.y}
            stroke={withAlpha(style.fillColor, 0.5)}
            strokeWidth={Math.max(style.strokeWidth * 2.5, 8)}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1={start.x}
            y1={start.y}
            x2={end.x}
            y2={end.y}
            stroke={HIT_STROKE}
            strokeWidth={18}
          />
          {handles}
        </g>
      );
    }

    if (item.type === "rectangle") {
      const x = Math.min(start.x, end.x);
      const y = Math.min(start.y, end.y);
      const width = Math.abs(end.x - start.x);
      const height = Math.abs(end.y - start.y);

      return (
        <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
          <rect
            x={x}
            y={y}
            width={width}
            height={height}
            fill={withAlpha(style.fillColor, style.fillOpacity)}
            {...common}
          />
          {handles}
        </g>
      );
    }

    if (item.type === "rotated-rectangle") {
      const points = rotatedRectanglePoints(start, end);

      return (
        <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
          <polygon
            points={pointsToString(points)}
            fill={withAlpha(style.fillColor, style.fillOpacity)}
            {...common}
          />
          <polyline
            points={pointsToString([...points, points[0]])}
            stroke={HIT_STROKE}
            strokeWidth={14}
            fill="none"
          />
          {handles}
        </g>
      );
    }

    if (item.type === "circle" || item.type === "ellipse") {
      const center = labelBetween(start, end);
      const rx = Math.max(Math.abs(end.x - start.x) / 2, 1);
      const ry =
        item.type === "circle"
          ? rx
          : Math.max(Math.abs(end.y - start.y) / 2, 1);

      return (
        <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
          <ellipse
            cx={center.x}
            cy={center.y}
            rx={rx}
            ry={ry}
            fill={withAlpha(style.fillColor, style.fillOpacity)}
            {...common}
          />
          <ellipse
            cx={center.x}
            cy={center.y}
            rx={rx}
            ry={ry}
            fill="none"
            stroke={HIT_STROKE}
            strokeWidth={14}
          />
          {handles}
        </g>
      );
    }

    if (item.type === "triangle") {
      const topX = (start.x + end.x) / 2;
      const topY = Math.min(start.y, end.y);
      const baseY = Math.max(start.y, end.y);
      const points = [
        { x: topX, y: topY },
        { x: Math.min(start.x, end.x), y: baseY },
        { x: Math.max(start.x, end.x), y: baseY },
      ];

      return (
        <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
          <polygon
            points={pointsToString(points)}
            fill={withAlpha(style.fillColor, style.fillOpacity)}
            {...common}
          />
          <polyline
            points={pointsToString([...points, points[0]])}
            stroke={HIT_STROKE}
            strokeWidth={14}
            fill="none"
          />
          {handles}
        </g>
      );
    }

    if (item.type === "arc") {
      const path = curvedPath(start, end, 0.42);

      return (
        <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
          <path d={path} fill="none" {...common} />
          <path d={path} fill="none" stroke={HIT_STROKE} strokeWidth={16} />
          {handles}
        </g>
      );
    }

    if (
      item.type === "brush" ||
      item.type === "pencil" ||
      item.type === "path" ||
      item.type === "curve" ||
      item.type === "polyline" ||
      item.type === "double-curve"
    ) {
      const path =
        item.type === "polyline" || item.type === "path"
          ? `M ${polylinePoints(start, end)
              .map((point) => `${point.x} ${point.y}`)
              .join(" L ")}`
          : curvedPath(start, end, item.type === "double-curve" ? 0.2 : 0.32);
      const strokeWidth =
        item.type === "brush"
          ? Math.max(style.strokeWidth * 2.5, 7)
          : item.type === "pencil"
            ? Math.max(style.strokeWidth, 2)
            : common.strokeWidth;
      const strokeColor =
        item.type === "brush"
          ? withAlpha(style.strokeColor, 0.72)
          : item.type === "pencil"
            ? style.strokeColor
            : common.stroke;

      return (
        <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
          <path
            d={path}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          {item.type === "double-curve" && (
            <path
              d={curvedPath(start, end, -0.2)}
              fill="none"
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          )}
          <path d={path} fill="none" stroke={HIT_STROKE} strokeWidth={16} />
          {handles}
        </g>
      );
    }

    if (
      item.type === "date-range" ||
      item.type === "price-range" ||
      item.type === "date-price-range"
    ) {
      const labelPoint = labelBetween(start, end);
      const label = buildTwoPointLabel(item);
      const dash = "5 5";
      const minX = Math.min(start.x, end.x);
      const maxX = Math.max(start.x, end.x);
      const minY = Math.min(start.y, end.y);
      const maxY = Math.max(start.y, end.y);

      return (
        <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
          {(item.type === "date-range" || item.type === "date-price-range") && (
            <>
              <line
                x1={start.x}
                y1={minY}
                x2={start.x}
                y2={maxY}
                strokeDasharray={dash}
                {...common}
              />
              <line
                x1={end.x}
                y1={minY}
                x2={end.x}
                y2={maxY}
                strokeDasharray={dash}
                {...common}
              />
              <line x1={start.x} y1={labelPoint.y} x2={end.x} y2={labelPoint.y} {...common} />
            </>
          )}
          {(item.type === "price-range" || item.type === "date-price-range") && (
            <>
              <line
                x1={minX}
                y1={start.y}
                x2={maxX}
                y2={start.y}
                strokeDasharray={dash}
                {...common}
              />
              <line
                x1={minX}
                y1={end.y}
                x2={maxX}
                y2={end.y}
                strokeDasharray={dash}
                {...common}
              />
              <line x1={labelPoint.x} y1={start.y} x2={labelPoint.x} y2={end.y} {...common} />
            </>
          )}
          <line
            x1={start.x}
            y1={start.y}
            x2={end.x}
            y2={end.y}
            stroke={HIT_STROKE}
            strokeWidth={16}
          />
          <DrawingLabel x={labelPoint.x} y={labelPoint.y} text={label} />
          {handles}
        </g>
      );
    }

    let x2 = end.x;
    let y2 = end.y;

    if (item.type === "ray") {
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      if (Math.abs(dx) > 0.5) {
        x2 = dx >= 0 ? size.width : 0;
        y2 = start.y + dy * ((x2 - start.x) / dx);
      } else {
        y2 = dy >= 0 ? size.height : 0;
      }
    }

    return (
      <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
        <line x1={start.x} y1={start.y} x2={x2} y2={y2} {...common} />
        <line
          x1={start.x}
          y1={start.y}
          x2={x2}
          y2={y2}
          stroke={HIT_STROKE}
          strokeWidth={14}
        />
        {handles}
      </g>
    );
  }

  if (isFreehandDrawing(item)) {
    const points = item.points
      .map((drawingPoint) => pointToScreen(drawingPoint))
      .filter((point): point is ScreenPoint => Boolean(point));

    if (points.length === 0) return null;

    const path = freehandPath(points);
    const strokeWidth =
      item.type === "brush"
        ? Math.max(style.strokeWidth * 2.75, 7)
        : Math.max(style.strokeWidth, 2);
    const strokeColor =
      item.type === "brush" ? withAlpha(style.strokeColor, 0.72) : style.strokeColor;

    return (
      <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
        <path
          d={path}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={path}
          fill="none"
          stroke={HIT_STROKE}
          strokeWidth={Math.max(18, strokeWidth + 10)}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </g>
    );
  }

  const point = pointToScreen(item.point);
  if (!point) return null;

  if (item.type === "horizontal-line") {
    return (
      <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
        <line x1={0} y1={point.y} x2={size.width} y2={point.y} {...common} />
        <line
          x1={0}
          y1={point.y}
          x2={size.width}
          y2={point.y}
          stroke={HIT_STROKE}
          strokeWidth={14}
        />
        {handles}
      </g>
    );
  }

  if (item.type === "vertical-line") {
    return (
      <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
        <line x1={point.x} y1={0} x2={point.x} y2={size.height} {...common} />
        <line
          x1={point.x}
          y1={0}
          x2={point.x}
          y2={size.height}
          stroke={HIT_STROKE}
          strokeWidth={14}
        />
        {handles}
      </g>
    );
  }

  if (isTextDrawing(item)) {
    return (
      <TextDrawingView
        item={item}
        point={point}
        style={style}
        handles={handles}
        onPointerDown={onPointerDown}
      />
    );
  }

  if (isMarkerDrawing(item)) {
    const glyphByType: Record<
      "arrow-mark-left" | "arrow-mark-right" | "arrow-mark-up" | "arrow-mark-down",
      string
    > = {
      "arrow-mark-left": "<",
      "arrow-mark-right": ">",
      "arrow-mark-up": "^",
      "arrow-mark-down": "v",
    };
    const markerSize = Math.max(style.fontSize + 5, 16);

    return (
      <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
        {item.type === "pin" ? (
          <>
            <circle
              cx={point.x}
              cy={point.y}
              r={Math.max(3, style.fontSize * 0.24)}
              fill={style.strokeColor}
            />
            <line
              x1={point.x}
              y1={point.y + 4}
              x2={point.x}
              y2={point.y + markerSize}
              stroke={style.strokeColor}
              strokeWidth={Math.max(1.5, style.strokeWidth)}
              strokeLinecap="round"
            />
          </>
        ) : item.type === "flag-mark" ? (
          <>
            <line
              x1={point.x}
              y1={point.y - markerSize * 0.6}
              x2={point.x}
              y2={point.y + markerSize * 0.65}
              stroke={style.strokeColor}
              strokeWidth={Math.max(1.5, style.strokeWidth)}
              strokeLinecap="round"
            />
            <path
              d={`M ${point.x} ${point.y - markerSize * 0.58} L ${
                point.x + markerSize * 0.75
              } ${point.y - markerSize * 0.42} L ${point.x} ${
                point.y - markerSize * 0.12
              } Z`}
              fill={withAlpha(style.fillColor, 0.35)}
              stroke={style.strokeColor}
              strokeWidth={Math.max(1, style.strokeWidth)}
              strokeLinejoin="round"
            />
          </>
        ) : (
          <text
            x={point.x}
            y={point.y}
            fill={style.strokeColor}
            fontSize={markerSize}
            fontWeight={800}
            textAnchor="middle"
            dominantBaseline="central"
          >
            {glyphByType[item.type]}
          </text>
        )}
        {handles}
      </g>
    );
  }

  const labelText = item.text ?? formatPrice(item.point.price);
  const labelWidth = Math.max(74, labelText.length * style.fontSize * 0.58 + 16);
  const labelHeight = style.fontSize + 10;

  return (
    <g pointerEvents="auto" onPointerDown={(event) => onPointerDown(event, item)}>
      <rect
        x={point.x + 8}
        y={point.y - labelHeight + 4}
        width={labelWidth}
        height={labelHeight}
        rx={4}
        fill={withAlpha(style.fillColor, style.fillOpacity)}
        stroke={style.strokeColor}
      />
      <text
        x={point.x + 16}
        y={point.y + 1}
        fill={style.strokeColor}
        fontSize={style.fontSize}
        fontWeight={700}
      >
        {labelText}
      </text>
      {handles}
    </g>
  );
}

function formatMeasurementScaleValue(diff: number) {
  const scaled = Math.round(diff * 100);
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
    signDisplay: "exceptZero",
  }).format(scaled);
}

function formatMeasurementDuration(startTime: string, endTime: string) {
  const start = new Date(startTime).getTime();
  const end = new Date(endTime).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end)) return "";
  const minutes = Math.max(0, Math.round(Math.abs(end - start) / 60_000));
  const days = Math.floor(minutes / 1_440);
  const hours = Math.floor((minutes % 1_440) / 60);
  const mins = minutes % 60;
  if (days > 0) return `${days}d ${hours}h ${mins}m`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m`;
}

function MeasurementElementView({
  measurement,
  candles,
  pointToScreen,
  formatPrice,
  size,
  onPointerDown,
}: {
  measurement: MeasurementState;
  candles: Candle[];
  pointToScreen: (point: DrawingPoint) => ScreenPoint | null;
  formatPrice: PriceFormatter;
  size: ScreenPoint;
  onPointerDown: (mode: "move" | "start" | "end", event: ReactPointerEvent<SVGElement>) => void;
}) {
  const start = pointToScreen(measurement.start);
  const end = pointToScreen(measurement.end);
  if (!start || !end) return null;

  const diff = measurement.end.price - measurement.start.price;
  const pct = measurement.start.price ? (diff / measurement.start.price) * 100 : 0;
  const color = measurement.style.strokeColor;
  const fill = withAlpha(measurement.style.fillColor, measurement.style.fillOpacity);
  const strokeWidth = Math.max(1, measurement.style.strokeWidth);
  const labelFontSize = Math.max(10, Math.min(16, measurement.style.fontSize));
  const minX = Math.min(start.x, end.x);
  const minY = Math.min(start.y, end.y);
  const width = Math.abs(end.x - start.x);
  const height = Math.abs(end.y - start.y);
  const startIndex = clamp(measurement.startIndex, 0, Math.max(candles.length - 1, 0));
  const endIndex = clamp(measurement.endIndex, 0, Math.max(candles.length - 1, 0));
  const from = Math.min(startIndex, endIndex);
  const to = Math.max(startIndex, endIndex);
  const bars = Math.max(1, to - from + 1);
  const volume = candles.slice(from, to + 1).reduce((total, candle) => total + candle.volume, 0);
  const duration = formatMeasurementDuration(measurement.start.time, measurement.end.time);
  const sign = diff >= 0 ? "+" : "";
  const priceText = `${sign}${formatPrice(diff)}`;
  const pctText = `${sign}${pct.toFixed(2)}%`;
  const scaleText = formatMeasurementScaleValue(diff);
  const primary = `${priceText} (${pctText}) ${scaleText}`;
  const secondary = duration ? `${bars} bars, ${duration}` : `${bars} bars`;
  const labelWidth = 166;
  const labelHeight = 70;
  const labelX = clamp(end.x - labelWidth / 2, 8, Math.max(8, size.x - labelWidth - 8));
  const labelY = clamp(Math.max(start.y, end.y) + 10, 8, Math.max(8, size.y - labelHeight - 8));
  const arrowSize = 5;
  const horizontalArrow = end.x >= start.x
    ? `${end.x},${start.y} ${end.x - arrowSize},${start.y - arrowSize} ${end.x - arrowSize},${start.y + arrowSize}`
    : `${end.x},${start.y} ${end.x + arrowSize},${start.y - arrowSize} ${end.x + arrowSize},${start.y + arrowSize}`;
  const verticalArrow = end.y >= start.y
    ? `${end.x},${end.y} ${end.x - arrowSize},${end.y - arrowSize} ${end.x + arrowSize},${end.y - arrowSize}`
    : `${end.x},${end.y} ${end.x - arrowSize},${end.y + arrowSize} ${end.x + arrowSize},${end.y + arrowSize}`;

  return (
    <g pointerEvents="auto" data-measurement-overlay="true">
      <rect
        x={minX}
        y={minY}
        width={Math.max(width, 1)}
        height={Math.max(height, 1)}
        fill={fill}
        stroke={color}
        strokeDasharray="5 4"
        strokeOpacity={0.65}
        strokeWidth={strokeWidth}
        style={{ cursor: "move" }}
        onPointerDown={(event) => onPointerDown("move", event)}
      />
      <line x1={start.x} y1={start.y} x2={end.x} y2={start.y} stroke={color} strokeWidth={strokeWidth} />
      <polygon points={horizontalArrow} fill={color} />
      <line x1={end.x} y1={start.y} x2={end.x} y2={end.y} stroke={color} strokeWidth={strokeWidth} />
      <polygon points={verticalArrow} fill={color} />
      <line
        x1={start.x}
        y1={start.y}
        x2={end.x}
        y2={start.y}
        stroke="transparent"
        strokeWidth={14}
        style={{ cursor: "ew-resize" }}
        onPointerDown={(event) => onPointerDown("end", event)}
      />
      <line
        x1={end.x}
        y1={start.y}
        x2={end.x}
        y2={end.y}
        stroke="transparent"
        strokeWidth={14}
        style={{ cursor: "ns-resize" }}
        onPointerDown={(event) => onPointerDown("end", event)}
      />
      <circle
        cx={start.x}
        cy={start.y}
        r={5}
        fill={color}
        style={{ cursor: "grab" }}
        onPointerDown={(event) => onPointerDown("start", event)}
      />
      <circle
        cx={end.x}
        cy={end.y}
        r={5}
        fill={color}
        style={{ cursor: "grab" }}
        onPointerDown={(event) => onPointerDown("end", event)}
      />
      <rect x={labelX} y={labelY} width={labelWidth} height={labelHeight} rx={4} fill={color} />
      <text x={labelX + labelWidth / 2} y={labelY + 21} textAnchor="middle" fill="#ffffff" fontSize={labelFontSize} fontWeight={700}>
        {primary}
      </text>
      <text x={labelX + labelWidth / 2} y={labelY + 42} textAnchor="middle" fill="#ffffff" fontSize={labelFontSize} fontWeight={700}>
        {secondary}
      </text>
      <text x={labelX + labelWidth / 2} y={labelY + 60} textAnchor="middle" fill="#ffffff" fontSize={Math.max(10, labelFontSize - 1)} fontWeight={700}>
        Vol {formatCompactVolume(volume)}
      </text>
    </g>
  );
}
export function DrawingOverlay({
  chart,
  series,
  containerRef,
  candleTimes,
  candles,
  drawing,
  exchange,
}: DrawingOverlayProps) {
  const { formatStockCurrency } = useCurrency();
  const formatPrice = (value: number) => formatStockCurrency(value, exchange);
  const [size, setSize] = useState({ width: 0, height: 0 });
  // Keeps the SVG/toolbar-facing cached size in step with a live read
  // (see the measurement drag/resize path below) without an unconditional
  // setState on every pointer-move - only updates when the value actually
  // moved, so the rest of the render (SVG width/height, toolbar
  // positioning) reflects the corrected size too, but nothing else has to
  // change how it consumes `size`.
  const syncOverlaySizeIfChanged = (next: { width: number; height: number }) => {
    setSize((current) =>
      current.width === next.width && current.height === next.height ? current : next
    );
  };
  const [renderTick, setRenderTick] = useState(0);
  const [textEditor, setTextEditor] = useState<TextEditorState | null>(null);
  const { measurement, setMeasurement } = drawing;

  const [isDraggingDrawing, setIsDraggingDrawing] = useState(false);
  const dragRef = useRef<DragState | null>(null);
  const textInputRef = useRef<HTMLTextAreaElement>(null);
  const textEditorOpen = Boolean(textEditor);
  const selectedDrawingId = drawing.selectedDrawingId;
  const selectDrawing = drawing.selectDrawing;
  const candleIndexByTime = useMemo(
    () => new Map(candles.map((candle, index) => [candle.time, index])),
    [candles]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let disposed = false;

    const recalculate = () => {
      if (disposed) return;
      setSize(getDrawingOverlaySize(chart, container));
      setRenderTick((current) => current + 1);
    };

    recalculate();
    try {
      chart.timeScale().subscribeVisibleTimeRangeChange(recalculate);
      chart.timeScale().subscribeVisibleLogicalRangeChange(recalculate);
    } catch {
    }

    let settleFrame = 0;
    const recalculateAfterChartResize = () => {
      recalculate();
      cancelAnimationFrame(settleFrame);
      settleFrame = requestAnimationFrame(() => {
        settleFrame = requestAnimationFrame(recalculate);
      });
    };

    const resizeObserver = new ResizeObserver(recalculateAfterChartResize);
    resizeObserver.observe(container);
    window.addEventListener("resize", recalculate);

    return () => {
      disposed = true;
      cancelAnimationFrame(settleFrame);
      try {
        chart.timeScale().unsubscribeVisibleTimeRangeChange(recalculate);
        chart.timeScale().unsubscribeVisibleLogicalRangeChange(recalculate);
      } catch {
      }
      resizeObserver.disconnect();
      window.removeEventListener("resize", recalculate);
    };
  }, [chart, containerRef]);

  useEffect(() => {
    if (!textEditorOpen) return;
    textInputRef.current?.focus();
  }, [textEditorOpen]);

  useEffect(() => {
    if (!selectedDrawingId || textEditorOpen) return;

    const clearSelection = () => {
      selectDrawing(null);
    };

    window.addEventListener("pointerdown", clearSelection);
    return () => {
      window.removeEventListener("pointerdown", clearSelection);
    };
  }, [selectDrawing, selectedDrawingId, textEditorOpen]);

  useEffect(() => {
    if (!drawing.crosshairActive || !isCursorTool(drawing.activeTool)) {
      try {
        chart.clearCrosshairPosition();
      } catch {
      }
    }
  }, [chart, drawing.activeTool, drawing.crosshairActive]);

  const [crosshairPoint, setCrosshairPoint] = useState<ScreenPoint | null>(null);

  useEffect(() => {
    const handleCrosshairMove = (param: { point?: { x: number; y: number } }) => {
      setCrosshairPoint(param.point ? { x: param.point.x, y: param.point.y } : null);
    };

    try {
      chart.subscribeCrosshairMove(handleCrosshairMove);
    } catch {
      return;
    }

    return () => {
      try {
        chart.unsubscribeCrosshairMove(handleCrosshairMove);
      } catch {
      }
    };
  }, [chart]);

  const showCustomCrosshair =
    drawing.crosshairActive && isCursorTool(drawing.activeTool) && crosshairPoint !== null;

  const getScreenPointFromEvent = (event: {
    clientX: number;
    clientY: number;
  }): ScreenPoint | null => {
    const container = containerRef.current;
    if (!container) return null;

    const rect = container.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const screenToDrawingPoint = (
    screen: ScreenPoint,
    useMagnet = drawing.magnetActive
  ): DrawingPoint | null => {
    try {
      const logical = chart.timeScale().coordinateToLogical(screen.x);
      const price = series.coordinateToPrice(screen.y);
      if (logical === null || price === null) return null;

      const time =
        normalizeTime(chart.timeScale().coordinateToTime(screen.x)) ??
        candleTimes[
          clamp(Math.round(Number(logical)), 0, Math.max(candleTimes.length - 1, 0))
        ];
      if (!time) return null;

      return {
        time,
        logical: Number(logical),
        price: useMagnet ? Math.round(Number(price) / 5) * 5 : Number(price),
      };
    } catch {
      return null;
    }
  };

  const getCandleIndexForPoint = (point: DrawingPoint) => {
    const byTime = candleIndexByTime.get(point.time);
    if (typeof byTime === "number") return byTime;
    if (typeof point.logical === "number") {
      return clamp(Math.round(point.logical), 0, Math.max(candles.length - 1, 0));
    }
    return 0;
  };

  const createMeasurementState = (
    start: DrawingPoint,
    end: DrawingPoint,
    style = getDefaultMeasurementStyle(start, end)
  ): MeasurementState => ({
    start,
    end,
    startIndex: getCandleIndexForPoint(start),
    endIndex: getCandleIndexForPoint(end),
    style: { ...style },
  });

  const syncCrosshairFromScreenPoint = (screen: ScreenPoint) => {
    if (!drawing.crosshairActive || !isCursorTool(drawing.activeTool)) return;

    const chartPoint = screenToDrawingPoint(screen, false);
    if (!chartPoint) {
      try {
        chart.clearCrosshairPosition();
      } catch {
      }
      return;
    }

    try {
      chart.setCrosshairPosition(chartPoint.price, chartPoint.time, series);
    } catch {
    }
  };

  const pointToScreen = (point: DrawingPoint): ScreenPoint | null => {
    try {
      const x =
        typeof point.logical === "number"
          ? chart.timeScale().logicalToCoordinate(point.logical as Logical)
          : chart.timeScale().timeToCoordinate(point.time);
      const y = series.priceToCoordinate(point.price);
      if (x === null || y === null) return null;
      return { x, y };
    } catch {
      return null;
    }
  };

  const movePointByDelta = (
    point: DrawingPoint,
    deltaX: number,
    deltaY: number
  ): DrawingPoint => {
    const screenPoint = pointToScreen(point);
    if (!screenPoint) return point;
    return (
      screenToDrawingPoint({
        x: screenPoint.x + deltaX,
        y: screenPoint.y + deltaY,
      }) ?? point
    );
  };

  const moveMeasurementByDelta = (
    item: MeasurementState,
    deltaX: number,
    deltaY: number
  ): MeasurementState => createMeasurementState(
    movePointByDelta(item.start, deltaX, deltaY),
    movePointByDelta(item.end, deltaX, deltaY),
    item.style
  );

  const moveDrawingByDelta = (
    item: DrawingElement,
    deltaX: number,
    deltaY: number
  ): DrawingElement => {
    if (isTwoPointDrawing(item)) {
      return {
        ...item,
        start: movePointByDelta(item.start, deltaX, deltaY),
        end: movePointByDelta(item.end, deltaX, deltaY),
      };
    }

    if (isFreehandDrawing(item)) {
      return {
        ...item,
        points: item.points.map((point) => movePointByDelta(point, deltaX, deltaY)),
      };
    }

    return {
      ...item,
      point: movePointByDelta(item.point, deltaX, deltaY),
    };
  };

  const updateHandle = (
    item: DrawingElement,
    handle: "start" | "end" | "point",
    point: DrawingPoint
  ): DrawingElement => {
    if (isTwoPointDrawing(item)) {
      return handle === "start"
        ? { ...item, start: point }
        : { ...item, end: point };
    }

    if (isFreehandDrawing(item)) {
      return item;
    }

    return { ...item, point };
  };

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;

      const container = containerRef.current;
      if (!container) return;

      const screenPoint = getScreenPointFromEvent(event);
      if (!screenPoint) return;

      syncCrosshairFromScreenPoint(screenPoint);

      const measureDrag = drag.kind === "measurement" || (drag.kind === "create" && drag.tool === "measure");
      const chartPoint = screenToDrawingPoint(screenPoint, measureDrag ? false : drawing.magnetActive);
      if (!chartPoint) return;

      if (drag.kind === "freehand") {
        if (distance(drag.lastScreen, screenPoint) < 2) return;

        const points = [...drag.points, chartPoint];
        dragRef.current = {
          ...drag,
          points,
          lastScreen: screenPoint,
        };
        drawing.setDraftDrawing(createFreehandDrawing(drag.tool, points));
        return;
      }

      if (drag.kind === "create") {
        if (drag.tool === "measure") {
          setMeasurement(createMeasurementState(drag.start, chartPoint));
          return;
        }

        const next = createTwoPointDrawing(drag.tool, drag.start, chartPoint);
        drawing.setDraftDrawing(next);
        return;
      }

      if (drag.kind === "measurement") {
        // Read the plot size live rather than trusting the cached `size`
        // state - the price scale's width (and therefore the real safe
        // bounds) can change without the chart container itself resizing
        // (e.g. toggling Auto/Percentage scale changes label text length),
        // and the cached state only refreshes on container resize/pan/zoom.
        // Cheap and deterministic: this is the same computation as
        // getDrawingOverlaySize, just invoked at the moment of interaction
        // instead of relying on a resize-driven cache.
        const liveSize = getDrawingOverlaySize(chart, container);
        syncOverlaySizeIfChanged(liveSize);
        const measurementBounds = computeSafeBounds(liveSize.width, liveSize.height, MEASUREMENT_SAFE_INSET_PX);

        if (drag.mode === "move") {
          const originalStartScreen = pointToScreen(drag.original.start);
          const originalEndScreen = pointToScreen(drag.original.end);
          const rawDeltaX = screenPoint.x - drag.origin.x;
          const rawDeltaY = screenPoint.y - drag.origin.y;
          const { x: deltaX, y: deltaY } =
            originalStartScreen && originalEndScreen
              ? clampMoveDelta(
                  [originalStartScreen, originalEndScreen],
                  rawDeltaX,
                  rawDeltaY,
                  measurementBounds
                )
              : { x: rawDeltaX, y: rawDeltaY };

          setMeasurement(moveMeasurementByDelta(drag.original, deltaX, deltaY));
          return;
        }

        // Resize: clamp the pointer's screen position to the safe (inset)
        // bounds before converting it to a market/time coordinate, so the
        // dragged handle - and the stroke/circle rendered at it - physically
        // stops before the SVG clip edge instead of resizing past it.
        const clampedHandleScreen = clampPointToBounds(screenPoint, measurementBounds);
        const handleChartPoint = screenToDrawingPoint(clampedHandleScreen, false) ?? chartPoint;
        setMeasurement(
          drag.mode === "start"
            ? createMeasurementState(handleChartPoint, drag.original.end, drag.original.style)
            : createMeasurementState(drag.original.start, handleChartPoint, drag.original.style)
        );
        return;
      }

      if (drag.kind === "move") {
        drawing.updateDrawing(drag.id, () =>
          moveDrawingByDelta(
            drag.original,
            screenPoint.x - drag.origin.x,
            screenPoint.y - drag.origin.y
          )
        );
        return;
      }

      drawing.updateDrawing(drag.id, (item) =>
        updateHandle(item, drag.handle, chartPoint)
      );
    };

    const onPointerUp = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;

      setIsDraggingDrawing(false);
      document.body.style.cursor = "";

      const container = containerRef.current;
      if (!container) return;

      const screenPoint = getScreenPointFromEvent(event);
      if (!screenPoint) return;

      if (event.pointerType === "touch") {
        setCrosshairPoint(null);
        try {
          chart.clearCrosshairPosition();
        } catch {
        }
      } else {
        syncCrosshairFromScreenPoint(screenPoint);
      }

      const measureDrag = drag.kind === "measurement" || (drag.kind === "create" && drag.tool === "measure");
      const chartPoint = screenToDrawingPoint(screenPoint, measureDrag ? false : drawing.magnetActive);

      if (drag.kind === "freehand") {
        const points =
          chartPoint && distance(drag.lastScreen, screenPoint) >= 2
            ? [...drag.points, chartPoint]
            : drag.points;

        if (points.length > 1 && distance(drag.origin, screenPoint) > 4) {
          const next = createFreehandDrawing(drag.tool, points);
          if (next) drawing.commitDrawing(next);
        } else {
          drawing.cancelDraft();
        }
      } else if (drag.kind === "create") {
        if (drag.tool === "measure") {
          if (chartPoint && distance(drag.origin, screenPoint) > 4) {
            setMeasurement(createMeasurementState(drag.start, chartPoint));
          } else {
            setMeasurement(null);
          }
          drawing.setActiveTool(DEFAULT_CURSOR_TOOL);
        } else if (chartPoint && distance(drag.origin, screenPoint) > 4) {
          const next = createTwoPointDrawing(drag.tool, drag.start, chartPoint);
          if (next) drawing.commitDrawing(next);
        } else {
          drawing.cancelDraft();
        }
      }

      dragRef.current = null;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);

      if (dragRef.current) document.body.style.cursor = "";
    };
  });

  const handleMeasurementPointerDown = (
    mode: "move" | "start" | "end",
    event: ReactPointerEvent<SVGElement>
  ) => {
    if (!measurement) return;
    event.preventDefault();
    event.stopPropagation();

    const screenPoint = getScreenPointFromEvent(event);
    if (!screenPoint) return;

    // Refresh the plot size once right away so the very first pointermove
    // of this drag clamps against current geometry, not whatever was last
    // cached (e.g. from before a scale-mode toggle).
    const container = containerRef.current;
    if (container) syncOverlaySizeIfChanged(getDrawingOverlaySize(chart, container));

    dragRef.current = {
      kind: "measurement",
      mode,
      original: measurement,
      origin: screenPoint,
    };
    setIsDraggingDrawing(true);
    document.body.style.cursor = mode === "move" ? "grabbing" : "crosshair";
  };

  const handleOverlayPointerMove = (event: ReactPointerEvent<SVGRectElement>) => {
    if (isCursorTool(drawing.activeTool)) return;

    const screenPoint = getScreenPointFromEvent(event);
    if (!screenPoint) return;

    syncCrosshairFromScreenPoint(screenPoint);
  };

  const handleOverlayPointerLeave = () => {
    if (!isCursorTool(drawing.activeTool)) {
      try {
        chart.clearCrosshairPosition();
      } catch {
      }
    }
  };

  const commitText = () => {
    if (!textEditor) return;
    const value = textEditor.value.trim();
    if (value) {
      drawing.commitDrawing(
        createTextDrawing(textEditor.tool, textEditor.point, value)
      );
    } else {
      drawing.setActiveTool(DEFAULT_CURSOR_TOOL);
    }
    setTextEditor(null);
  };

  const handleCreatePointerDown = (event: ReactPointerEvent<SVGRectElement>) => {
    if (isCursorTool(drawing.activeTool)) {
      drawing.selectDrawing(null);
      return;
    }

    const screenPoint = getScreenPointFromEvent(event);
    if (!screenPoint) return;

    syncCrosshairFromScreenPoint(screenPoint);

    const chartPoint = screenToDrawingPoint(screenPoint, drawing.activeTool === "measure" ? false : drawing.magnetActive);
    if (!chartPoint) return;

    event.preventDefault();

    if (textEditorTools.has(drawing.activeTool)) {
      const tool = drawing.activeTool as TextDrawing["type"];
      drawing.selectDrawing(null);
      setTextEditor({
        tool,
        point: chartPoint,
        x: screenPoint.x,
        y: screenPoint.y,
        value: defaultTextValue(tool, chartPoint, formatPrice),
      });
      return;
    }

    if (drawing.activeTool === "measure") {
      drawing.selectDrawing(null);
      setMeasurement(createMeasurementState(chartPoint, chartPoint));
      dragRef.current = {
        kind: "create",
        tool: "measure",
        start: chartPoint,
        origin: screenPoint,
      };
      return;
    }

    if (pointDrawingTools.has(drawing.activeTool)) {
      const next = createPointDrawing(drawing.activeTool, chartPoint, formatPrice);
      if (next) drawing.commitDrawing(next);
      return;
    }

    if (freehandDrawingTools.has(drawing.activeTool)) {
      dragRef.current = {
        kind: "freehand",
        tool: drawing.activeTool as FreehandDrawing["type"],
        points: [chartPoint],
        origin: screenPoint,
        lastScreen: screenPoint,
      };
      drawing.setDraftDrawing(
        createFreehandDrawing(drawing.activeTool, [chartPoint])
      );
      return;
    }

    if (twoPointDrawingTools.has(drawing.activeTool)) {
      dragRef.current = {
        kind: "create",
        tool: drawing.activeTool,
        start: chartPoint,
        origin: screenPoint,
      };
      drawing.setDraftDrawing(
        createTwoPointDrawing(drawing.activeTool, chartPoint, chartPoint)
      );
    }
  };

  const handleDrawingPointerDown = (
    event: ReactPointerEvent<SVGGElement | SVGCircleElement>,
    item: DrawingElement,
    handle?: "start" | "end" | "point"
  ) => {
    event.preventDefault();
    event.stopPropagation();
    drawing.selectDrawing(item.id);

    if (!isCursorTool(drawing.activeTool)) {
      drawing.setActiveTool(DEFAULT_CURSOR_TOOL);
      return;
    }

    if (item.locked) return;

    drawing.beginEdit();
    const owner = event.currentTarget.ownerSVGElement ?? event.currentTarget;
    const rect = owner.getBoundingClientRect();
    const origin = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };

    dragRef.current = handle
      ? { kind: "handle", id: item.id, handle, original: item }
      : { kind: "move", id: item.id, original: item, origin };

    setIsDraggingDrawing(true);
    document.body.style.cursor = "grabbing";
  };

  const drawingsToRender = useMemo(
    () => [
      ...drawing.drawings.filter((item) => !item.hidden),
      ...(drawing.draftDrawing ? [drawing.draftDrawing] : []),
    ],
    [drawing.draftDrawing, drawing.drawings]
  );

  const selectedDrawing =
    drawing.drawings.find((item) => item.id === drawing.selectedDrawingId) ?? null;

  const selectedToolbarPosition = (() => {
    if (!selectedDrawing || selectedDrawing.hidden) return null;

    const sourcePoints = isTwoPointDrawing(selectedDrawing)
      ? [selectedDrawing.start, selectedDrawing.end]
      : isFreehandDrawing(selectedDrawing)
        ? selectedDrawing.points
      : [selectedDrawing.point];
    const screenPoints = sourcePoints
      .map((point) => pointToScreen(point))
      .filter((point): point is ScreenPoint => Boolean(point));
    if (screenPoints.length === 0) return null;

    const toolbarWidth = Math.min(282, Math.max(220, size.width - 24));
    const toolbarHeight = 44;

    return computeSideToolbarPosition(screenPoints, toolbarWidth, toolbarHeight, size.width, size.height);
  })();

  const measurementToolbarPosition = (() => {
    if (!measurement) return null;

    const start = pointToScreen(measurement.start);
    const end = pointToScreen(measurement.end);
    if (!start || !end) return null;

    const toolbarWidth = Math.min(282, Math.max(220, size.width - 24));
    const toolbarHeight = 44;

    return computeSideToolbarPosition([start, end], toolbarWidth, toolbarHeight, size.width, size.height);
  })();
  const textEditorPosition = textEditor
    ? {
        x: clamp(textEditor.x, 12, Math.max(12, size.width - 268)),
        y: clamp(textEditor.y, 12, Math.max(12, size.height - 164)),
      }
    : null;

  const updateSelectedStyle = (style: Partial<DrawingStyle>) => {
    if (!selectedDrawing) return;
    drawing.beginEdit();
    drawing.updateDrawing(selectedDrawing.id, (item) => ({
      ...item,
      style: {
        ...resolveDrawingStyle(item),
        ...style,
      },
    }));
  };

  const updateMeasurementStyle = (style: Partial<DrawingStyle>) => {
    setMeasurement((current) =>
      current
        ? {
            ...current,
            style: {
              ...current.style,
              ...style,
            },
          }
        : current
    );
  };
  void renderTick;

  // Read the plot bounds live for the render-time clip rather than trusting
  // the cached `size` state, so a ray/extended-line's own geometry (which
  // already extends itself to size.width/size.height, see the "ray" branch
  // in DrawingElementView) is still hard-stopped at the real, current plot
  // edge even if `size` happens to be stale - a visual safety net on top of
  // (not instead of) that geometry, and independent of it.
  const clipPathId = useId();
  const plotClipSize = (() => {
    try {
      const width = chart.timeScale().width();
      const height = chart.paneSize().height;
      if (Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0) {
        return { width, height };
      }
    } catch {
    }
    return size;
  })();

  return (
    <div className="pointer-events-none absolute inset-0" style={{ zIndex: 14 }}>
      {!isCursorTool(drawing.activeTool) && (
        <svg
          width={size.width}
          height={size.height}
          viewBox={`0 0 ${Math.max(size.width, 1)} ${Math.max(size.height, 1)}`}
          className="pointer-events-auto absolute inset-0 touch-none"
        >
          <rect
            x={0}
            y={0}
            width={size.width}
            height={size.height}
            fill="transparent"
            pointerEvents="all"
            onPointerMove={handleOverlayPointerMove}
            onPointerLeave={handleOverlayPointerLeave}
            onPointerDown={handleCreatePointerDown}
          />
        </svg>
      )}

      <svg
        data-drawing-overlay="true"
        width={size.width}
        height={size.height}
        viewBox={`0 0 ${Math.max(size.width, 1)} ${Math.max(size.height, 1)}`}
        className="pointer-events-none absolute inset-0 touch-none overflow-visible"
      >
        <defs>
          <clipPath id={clipPathId}>
            <rect x={0} y={0} width={plotClipSize.width} height={plotClipSize.height} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipPathId})`}>
        {drawingsToRender.map((item) => (

          <g
            key={item.id}
            pointerEvents="auto"
            style={{
              cursor: isCursorTool(drawing.activeTool)
                ? item.locked
                  ? "default"
                  : isDraggingDrawing
                    ? "grabbing"
                    : "grab"
                : undefined,
            }}
          >
            <DrawingElementView
              item={item}
              size={size}
              selectedDrawingId={drawing.selectedDrawingId}
              draftDrawingId={drawing.draftDrawing?.id ?? null}
              pointToScreen={pointToScreen}
              formatPrice={formatPrice}
              onPointerDown={handleDrawingPointerDown}
            />
          </g>
        ))}
        {measurement && (
          <MeasurementElementView
            measurement={measurement}
            candles={candles}
            pointToScreen={pointToScreen}
            formatPrice={formatPrice}
            size={{ x: size.width, y: size.height }}
            onPointerDown={handleMeasurementPointerDown}
          />
        )}
        {showCustomCrosshair && crosshairPoint && (
          <g pointerEvents="none">
            <line
              x1={0}
              y1={crosshairPoint.y}
              x2={size.width}
              y2={crosshairPoint.y}
              stroke="var(--scanner-crosshair)"
              strokeWidth={1}
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={crosshairPoint.x}
              y1={0}
              x2={crosshairPoint.x}
              y2={size.height}
              stroke="var(--scanner-crosshair)"
              strokeWidth={1}
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        )}
        </g>
      </svg>

      {selectedDrawing && selectedToolbarPosition && (
        <DrawingStyleToolbar
          key={selectedDrawing.id}
          style={resolveDrawingStyle(selectedDrawing)}
          textMode={isTextLikeDrawing(selectedDrawing)}
          position={selectedToolbarPosition}
          onStyleChange={updateSelectedStyle}
          onDelete={drawing.deleteSelected}
        />
      )}

      {measurement && measurementToolbarPosition && (
        <DrawingStyleToolbar
          key="measurement-toolbar"
          style={measurement.style}
          textMode={false}
          position={measurementToolbarPosition}
          onStyleChange={updateMeasurementStyle}
          onDelete={() => setMeasurement(null)}
        />
      )}
      {textEditor && textEditorPosition && (
        <div
          className="pointer-events-auto absolute z-40 flex w-64 max-w-[calc(100%-1.5rem)] flex-col gap-2 rounded-lg border border-[var(--scanner-toolbar-border)] bg-[var(--scanner-editor-bg)] p-2 shadow-2xl"
          style={{
            left: textEditorPosition.x,
            top: textEditorPosition.y,
          }}
          onPointerDown={(event) => event.stopPropagation()}
        >
          <textarea
            ref={textInputRef}
            value={textEditor.value}
            onChange={(event) =>
              setTextEditor((current) =>
                current ? { ...current, value: event.target.value } : current
              )
            }
            onKeyDown={(event) => {
              event.stopPropagation();
              if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
                event.preventDefault();
                commitText();
              }
              if (event.key === "Escape") {
                event.preventDefault();
                setTextEditor(null);
                drawing.setActiveTool(DEFAULT_CURSOR_TOOL);
              }
            }}
            className="min-h-20 w-full resize rounded-md border border-border bg-[var(--scanner-editor-input)] px-2 py-1.5 text-xs font-semibold text-foreground outline-none focus:border-primary/70"
          />
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => {
                setTextEditor(null);
                drawing.setActiveTool(DEFAULT_CURSOR_TOOL);
              }}
              className="h-8 rounded-md border border-border px-3 text-xs font-semibold text-muted-foreground transition-colors hover:border-muted-foreground hover:text-foreground"
            >
              Cancel
            </button>
            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={commitText}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-primary/70 bg-primary px-3 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/80"
            >
              <Check className="size-3.5" />
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

