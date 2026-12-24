import type { CSSProperties } from "react";
import {
  BarChart3,
  BellRing,
  LayoutGrid,
  Star,
  type LucideIcon,
} from "lucide-react";
import { PlatformChartVisual } from "@/features/marketing-visuals";
import { cn } from "@/utils/cn";
import { HarvestField } from "./HarvestField";

const NOTES: Array<{
  icon: LucideIcon;
  title: string;
  detail: string;
  position: string;
}> = [
  {
    icon: LayoutGrid,
    title: "Sector strength updated",
    detail: "IT leads this week",
    position: "-left-28 top-[34%]",
  },
  {
    icon: BellRing,
    title: "Price alert",
    detail: "NILGIRIINF crossed ₹1,300",
    position: "-right-24 top-[4%]",
  },
  {
    icon: Star,
    title: "6 stocks stood out",
    detail: "Unusual weekly strength",
    position: "-left-16 bottom-[8%]",
  },
  {
    icon: BarChart3,
    title: "Backtest ready",
    detail: "SAHYADRI · 16 past weeks",
    position: "-right-28 bottom-[30%]",
  },
];

export function HeroShowcase() {
  return (
    <div className="relative mt-14 md:mt-16">
      <div
        className="absolute -inset-x-6 -top-10 bottom-0 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_78%)] sm:-inset-x-16"
        aria-hidden="true"
      >
        <HarvestField className="absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <PlatformChartVisual className="relative shadow-2xl shadow-black/30" />

        {NOTES.map((note, index) => (
          <div
            key={note.title}
            className={cn(
              "landing-float-note pointer-events-none absolute hidden items-center gap-2.5 rounded-xl border border-landing-border bg-popover/95 px-3.5 py-2.5 shadow-xl backdrop-blur-sm xl:flex",
              note.position,
            )}
            style={
              {
                "--landing-note-delay": `${0.5 + index * 0.35}s`,
              } as CSSProperties
            }
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-gold/15 text-landing-accent-text">
              <note.icon className="size-4" />
            </span>
            <span className="whitespace-nowrap">
              <span className="block text-xs font-semibold text-foreground">
                {note.title}
              </span>
              <span className="block font-mono text-[0.6875rem] text-muted-foreground">
                {note.detail}
              </span>
            </span>
          </div>
        ))}
      </div>

      <p className="relative mt-4 text-center font-mono text-[0.6875rem] tracking-[0.08em] text-landing-text-muted">
        Example data · each dot behind is a listed stock
      </p>
    </div>
  );
}

export function HeroNotesStack({ className }: { className?: string }) {
  return (
    <ul
      className={cn("flex w-full flex-col gap-2", className)}
      aria-label="Example updates Stock Harvesting prepares for you"
    >
      {NOTES.slice(0, 2).map((note, index) => (
        <li
          key={note.title}
          className="landing-float-note flex items-center gap-3 rounded-xl border border-landing-border bg-card/90 px-3.5 py-2.5 shadow-sm backdrop-blur-sm"
          style={
            {
              "--landing-note-delay": `${0.35 + index * 0.25}s`,
            } as CSSProperties
          }
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-gold/15 text-landing-accent-text">
            <note.icon className="size-4" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-foreground">
              {note.title}
            </span>
            <span className="block truncate font-mono text-[0.6875rem] text-muted-foreground">
              {note.detail}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
