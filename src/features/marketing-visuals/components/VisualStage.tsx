import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

const STAGE_SIZES = {
  wide: "text-[clamp(0.625rem,2.4cqw,1rem)]",
  half: "text-[clamp(0.625rem,3cqw,1rem)]",
} as const;

type VisualStageProps = {
  label: string;
  size?: keyof typeof STAGE_SIZES;
  className?: string;
  children: ReactNode;
};

export function VisualStage({ label, size = "wide", className, children }: VisualStageProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "@container relative isolate overflow-hidden rounded-2xl border border-border bg-card/40 select-none",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-size-[4.5cqw_4.5cqw]"
      />
      <div
        aria-hidden
        className="absolute -top-1/3 left-1/2 -z-10 size-[70cqw] -translate-x-1/2 rounded-full bg-brand-gold/10 blur-3xl"
      />
      <div aria-hidden className={cn("h-full leading-snug", STAGE_SIZES[size])}>
        {children}
      </div>
    </div>
  );
}

export function VisualPanel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[0.7em] border border-white/10 bg-background text-foreground shadow-[0_1px_2px_rgb(0_0_0/0.4),0_1.6em_3em_-1.2em_rgb(0_0_0/0.8)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

const PILL_TONES = {
  gold: "bg-brand-gold/15 text-brand-gold",
  green: "bg-brand-green/15 text-brand-green",
  red: "bg-brand-red/15 text-brand-red",
  muted: "bg-white/6 text-muted-foreground",
} as const;

export function VisualPill({ tone = "muted", children }: { tone?: keyof typeof PILL_TONES; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-[0.3em] rounded-full px-[0.6em] py-[0.15em] text-[0.78em] font-semibold",
        PILL_TONES[tone],
      )}
    >
      {children}
    </span>
  );
}

export function ExampleTag() {
  return (
    <span className="rounded-[0.3em] border border-white/10 px-[0.45em] py-[0.05em] text-[0.68em] font-medium tracking-wide text-muted-foreground uppercase">
      Example
    </span>
  );
}
