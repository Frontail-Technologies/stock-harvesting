"use client";

import { useEffect, useState } from "react";

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const SCAN_HOUR_IST = 16;

function nextScan(now: Date): Date {
  const ist = new Date(now.getTime() + IST_OFFSET_MS);
  const daysUntilFriday = (5 - ist.getUTCDay() + 7) % 7;
  const target = new Date(
    Date.UTC(
      ist.getUTCFullYear(),
      ist.getUTCMonth(),
      ist.getUTCDate() + daysUntilFriday,
      SCAN_HOUR_IST,
    ),
  );
  if (target.getTime() <= ist.getTime())
    target.setUTCDate(target.getUTCDate() + 7);
  return new Date(target.getTime() - IST_OFFSET_MS);
}

function describe(now: Date) {
  const target = nextScan(now);
  const minutes = Math.max(
    0,
    Math.floor((target.getTime() - now.getTime()) / 60000),
  );
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  const rest = minutes % 60;
  const left =
    days > 0
      ? `${days}d ${hours}h`
      : hours > 0
        ? `${hours}h ${rest}m`
        : `${rest}m`;
  const day = target.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "Asia/Kolkata",
  });
  return { day, left };
}

export function NextScanCountdown({ className }: { className?: string }) {
  const [label, setLabel] = useState<{ day: string; left: string } | null>(
    null,
  );

  useEffect(() => {
    const update = () => setLabel(describe(new Date()));
    update();
    const timer = window.setInterval(update, 60000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className={className}>
      <span className="text-muted-foreground">Next scan</span>{" "}
      <span className="font-semibold text-foreground">
        {label ? `${label.day}, after the close` : "Friday, after the close"}
      </span>
      {label && (
        <>
          <span className="mx-2 text-muted-foreground/50">·</span>
          <span className="font-mono font-semibold text-landing-accent-text tabular-nums">
            {label.left}
          </span>
        </>
      )}
    </p>
  );
}
