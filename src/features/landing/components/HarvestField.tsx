"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

const DEFAULT_COLUMNS = 100;
const DEFAULT_ROWS = 50;
const PICKS_PER_SWEEP = 4;
const SWEEP_MS = 5200;
const HOLD_MS = 2600;

export type FieldPick = { column: number; row: number };
type Pick = FieldPick;

export function fieldSeed(cycle: number) {
  return 11 + cycle * 7;
}

export function seededPicks(
  seed: number,
  columns = DEFAULT_COLUMNS,
  rows = DEFAULT_ROWS,
): Pick[] {
  let state = seed;
  const next = () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
  const picks: Pick[] = [];
  for (
    let attempt = 0;
    picks.length < PICKS_PER_SWEEP && attempt < 400;
    attempt += 1
  ) {
    const column =
      Math.round(columns * 0.06) + Math.floor(next() * (columns * 0.6));
    const row = Math.floor(rows * 0.1) + Math.floor(next() * (rows * 0.72));
    const apart = picks.every(
      (pick) =>
        Math.abs(pick.column - column) > columns * 0.14 &&
        Math.abs(pick.row - row) > rows * 0.14,
    );
    if (apart) picks.push({ column, row });
  }
  return picks.sort((a, b) => a.column - b.column);
}

function readColors(element: HTMLElement) {
  const styles = getComputedStyle(element);
  const fg =
    styles.getPropertyValue("--landing-fg-rgb").trim() || "255 255 255";
  const gold = styles.getPropertyValue("--brand-gold").trim() || "#f5b800";
  return { dot: `rgb(${fg} / 0.22)`, dotLit: `rgb(${fg} / 0.55)`, gold };
}

export function HarvestField({
  className,
  onLitChange,
  columns = DEFAULT_COLUMNS,
  rows = DEFAULT_ROWS,
}: {
  className?: string;
  columns?: number;
  rows?: number;
  onLitChange?: (count: number, cycle: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const litRef = useRef(-1);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let cycle = 0;
    let cycleStart = performance.now();
    let picks = seededPicks(fieldSeed(0), columns, rows);
    let colors = readColors(canvas);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const reportLit = (count: number) => {
      const key = cycle * 10 + count;
      if (key !== litRef.current) {
        litRef.current = key;
        onLitChange?.(count, cycle);
      }
    };

    const draw = (progress: number) => {
      context.clearRect(0, 0, width, height);
      const stepX = width / columns;
      const stepY = height / rows;
      const radius = Math.max(0.8, Math.min(stepX, stepY) * 0.22);
      const scanX = progress * width;

      context.fillStyle = colors.dot;
      for (let column = 0; column < columns; column += 1) {
        const x = column * stepX + stepX / 2;
        const distance = scanX - x;
        const glow = distance >= 0 && distance < stepX * 6;
        if (glow) context.fillStyle = colors.dotLit;
        for (let row = 0; row < rows; row += 1) {
          context.beginPath();
          context.arc(x, row * stepY + stepY / 2, radius, 0, Math.PI * 2);
          context.fill();
        }
        if (glow) context.fillStyle = colors.dot;
      }

      let lit = 0;
      for (const pick of picks) {
        const x = pick.column * stepX + stepX / 2;
        if (x > scanX) continue;
        lit += 1;
        const y = pick.row * stepY + stepY / 2;
        context.fillStyle = colors.gold;
        context.beginPath();
        context.arc(x, y, radius * 2.4, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = colors.gold;
        context.globalAlpha = 0.35;
        context.lineWidth = 1;
        context.beginPath();
        context.arc(x, y, radius * 5.5, 0, Math.PI * 2);
        context.stroke();
        context.globalAlpha = 1;
      }

      if (progress > 0 && progress < 1) {
        const band = stepX * 6;
        const gradient = context.createLinearGradient(
          scanX - band,
          0,
          scanX,
          0,
        );
        gradient.addColorStop(0, "rgba(245, 184, 0, 0)");
        gradient.addColorStop(1, "rgba(245, 184, 0, 0.22)");
        context.fillStyle = gradient;
        context.fillRect(scanX - band, 0, band, height);
        context.fillStyle = colors.gold;
        context.fillRect(scanX - 1, 0, 2, height);
      }

      reportLit(lit);
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!visible) return;
      const elapsed = now - cycleStart;
      if (elapsed > SWEEP_MS + HOLD_MS) {
        cycle += 1;
        cycleStart = now;
        picks = seededPicks(fieldSeed(cycle), columns, rows);
        colors = readColors(canvas);
        draw(0);
        return;
      }
      draw(Math.min(elapsed / SWEEP_MS, 1));
    };

    resize();
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) draw(1);
    });
    resizeObserver.observe(canvas);

    if (reducedMotion) {
      draw(1);
      return () => resizeObserver.disconnect();
    }

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    intersectionObserver.observe(canvas);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [onLitChange, columns, rows]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("block size-full", className)}
    />
  );
}
