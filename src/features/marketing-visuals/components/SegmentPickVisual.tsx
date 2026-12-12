import { cn } from "@/utils/cn";
import { ExampleTag, MonoLabel, VisualPanel, VisualStage } from "./VisualStage";

const SEGMENTS = [
  { name: "Whole BSE", count: "5,000+" },
  { name: "BSE 500", count: "500", active: true },
  { name: "BSE 100", count: "100" },
  { name: "BSE IT", count: "77" },
  { name: "BSE Healthcare", count: "124" },
  { name: "BSE Capital Goods", count: "34" },
];

export function SegmentPickVisual({ className }: { className?: string }) {
  return (
    <VisualStage label="A list of BSE segments with BSE 500 selected, using example data" className={className}>
      <div className="flex h-full flex-col justify-center p-[1.6em]">
        <VisualPanel>
          <div className="flex items-center justify-between border-b border-border px-[1.1em] py-[0.8em]">
            <MonoLabel className="text-landing-accent-text">Choose a segment</MonoLabel>
            <ExampleTag />
          </div>
          <ul>
            {SEGMENTS.map((segment, index) => (
              <li
                key={segment.name}
                className={cn(
                  "flex items-center gap-[0.9em] px-[1.1em] py-[0.75em]",
                  index > 0 && "border-t border-border",
                  segment.active && "bg-brand-gold/10",
                )}
              >
                <span
                  className={cn(
                    "size-[0.75em] shrink-0",
                    segment.active ? "bg-brand-gold shadow-[0_0_0.7em_var(--brand-gold)]" : "border border-landing-fg/30",
                  )}
                />
                <span className={cn("flex-1 truncate", segment.active ? "font-semibold" : "text-foreground/80")}>
                  {segment.name}
                </span>
                <MonoLabel>{segment.count} stocks</MonoLabel>
              </li>
            ))}
          </ul>
        </VisualPanel>
      </div>
    </VisualStage>
  );
}
