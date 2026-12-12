import { FileSpreadsheet, LayoutGrid, MessageCircle, PlaySquare, UserRound, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";
import { ExampleTag, VisualPanel, VisualPill, VisualStage } from "./VisualStage";

const NOISE: Array<{ icon: LucideIcon; from: string; text: string; row: number; shift: string }> = [
  { icon: MessageCircle, from: "Telegram, 9:12 pm", text: "Target 2x in 10 days!!", row: 1, shift: "@3xl:w-[84%]" },
  { icon: PlaySquare, from: "YouTube", text: "Top 5 stocks to buy NOW", row: 3, shift: "@3xl:ml-[24%]" },
  { icon: LayoutGrid, from: "Browser", text: "14 screener tabs open", row: 0, shift: "@3xl:w-[70%]" },
  { icon: FileSpreadsheet, from: "Excel", text: "watchlist_final_v3.xlsx", row: 2, shift: "@3xl:ml-[14%] @3xl:w-[76%]" },
  { icon: UserRound, from: "A friend's tip", text: "Buy before results?", row: 4, shift: "@3xl:w-[78%]" },
];

const WEEK = [
  { symbol: "NORTHWIND", sector: "Capital Goods" },
  { symbol: "SAHYADRI", sector: "Chemicals" },
  { symbol: "KONKANPH", sector: "Healthcare" },
  { symbol: "INDUSPWR", sector: "Power" },
  { symbol: "VEDANTSTL", sector: "Metals" },
];

const HEAD = 17;
const rowY = (index: number) => HEAD + ((100 - HEAD) / WEEK.length) * (index + 0.5);
const noiseY = (index: number) => (100 / NOISE.length) * (index + 0.5);

export function NoiseToShortlistVisual({ className }: { className?: string }) {
  return (
    <VisualStage
      label="Stock tips from chat, videos, browser tabs and spreadsheets, each joined to one weekly shortlist, using example data"
      className={className}
    >
      <div className="grid gap-[1.4em] p-[1.6em] @3xl:h-[30em] @3xl:grid-cols-[minmax(0,1fr)_12%_minmax(0,1.1fr)] @3xl:gap-0 @3xl:p-[2.6em]">
        <ul className="flex flex-col gap-[0.6em] @3xl:gap-0">
          {NOISE.map((item) => (
            <li key={item.from} className="flex items-center @3xl:flex-1">
              <span
                className={cn(
                  "flex w-full shrink-0 items-center gap-[0.8em] rounded-[0.6em] border border-dashed border-white/20 bg-background/60 px-[0.95em] py-[0.7em] @3xl:shrink",
                  item.shift,
                )}
              >
                <item.icon className="size-[1.35em] shrink-0 text-muted-foreground" strokeWidth={1.6} />
                <span className="min-w-0">
                  <span className="block truncate text-[0.78em] text-muted-foreground">{item.from}</span>
                  <span className="block truncate font-medium text-foreground/80 line-through decoration-brand-red/50">
                    {item.text}
                  </span>
                </span>
              </span>
              <span className="hidden h-[1.5px] min-w-0 flex-1 bg-brand-gold/70 @3xl:block" />
            </li>
          ))}
        </ul>

        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden size-full @3xl:block" fill="none">
          {NOISE.map((item, index) => (
            <path
              key={item.from}
              d={`M0 ${noiseY(index)} C52 ${noiseY(index)} 48 ${rowY(item.row)} 100 ${rowY(item.row)}`}
              className="stroke-brand-gold/70"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        <VisualPanel className="grid @3xl:grid-rows-[17%_repeat(5,minmax(0,1fr))]">
          <div className="flex items-center justify-between border-b border-white/8 px-[1.3em] py-[0.8em] @3xl:py-0">
            <p className="text-[1.15em] font-semibold">This week&apos;s Harvest</p>
            <ExampleTag />
          </div>
          {WEEK.map((row, index) => (
            <div
              key={row.symbol}
              className={cn("flex items-center gap-[0.9em] px-[1.3em] py-[0.7em] @3xl:py-0", index > 0 && "border-t border-white/6")}
            >
              <span className="w-[1.4em] shrink-0 text-[0.85em] text-muted-foreground tabular-nums">{index + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{row.symbol}</span>
                <span className="block truncate text-[0.75em] text-muted-foreground">{row.sector}</span>
              </span>
              <VisualPill tone="gold">Qualified</VisualPill>
            </div>
          ))}
        </VisualPanel>
      </div>
    </VisualStage>
  );
}
