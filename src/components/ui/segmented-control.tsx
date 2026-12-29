"use client";

import { cn } from "@/utils/cn";

type SegmentedControlProps<Value extends string> = {
  label: string;
  value: Value;
  options: ReadonlyArray<{ value: Value; label: string }>;
  onValueChange: (value: Value) => void;
  className?: string;
};

export function SegmentedControl<Value extends string>({
  label,
  value,
  options,
  onValueChange,
  className,
}: SegmentedControlProps<Value>) {
  return (
    <div role="group" aria-label={label} className={cn("flex rounded-[11px] bg-muted p-[3px]", className)}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onValueChange(option.value)}
            className={cn(
              "h-11 min-w-0 flex-1 cursor-pointer rounded-lg px-2.5 text-sm font-semibold whitespace-nowrap text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring md:h-[38px] md:min-w-11",
              selected && "bg-foreground text-background",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
