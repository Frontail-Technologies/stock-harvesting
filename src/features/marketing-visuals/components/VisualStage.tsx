import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type VisualStageProps = {
  label: string;
  className?: string;
  children: ReactNode;
};

const CORNERS = ["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"];

export function VisualStage({ label, className, children }: VisualStageProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "@container relative isolate overflow-hidden rounded-[3px] border border-border bg-background select-none",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(var(--landing-dot)_1px,transparent_1px)] bg-size-[3cqw_3cqw]"
      />
      {CORNERS.map((corner) => (
        <span key={corner} aria-hidden className={cn("absolute size-1.5 bg-brand-gold", corner)} />
      ))}
      <div aria-hidden className="h-full text-[clamp(0.625rem,2.4cqw,1rem)] leading-snug">
        {children}
      </div>
    </div>
  );
}

export function VisualPanel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("overflow-hidden rounded-[3px] border border-border bg-card text-foreground", className)}>
      {children}
    </div>
  );
}

export function MonoLabel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span className={cn("font-mono text-[0.72em] tracking-[0.18em] text-muted-foreground uppercase", className)}>
      {children}
    </span>
  );
}

export function QualifiedTag() {
  return (
    <span className="inline-flex shrink-0 items-center gap-[0.45em] font-mono text-[0.7em] tracking-[0.16em] text-landing-accent-text uppercase">
      <span className="size-[0.55em] bg-brand-gold shadow-[0_0_0.6em_var(--brand-gold)]" />
      Qualified
    </span>
  );
}

export function ExampleTag() {
  return <MonoLabel className="border border-border px-[0.5em] py-[0.1em]">Example</MonoLabel>;
}
