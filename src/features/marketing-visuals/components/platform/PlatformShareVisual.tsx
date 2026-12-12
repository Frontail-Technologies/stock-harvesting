import {
  Check,
  Download,
  Image as ImageIcon,
  Link2,
  Share2,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { PlatformChartVisual } from "./PlatformChartVisual";

export function PlatformShareVisual({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="The chart share menu open, with a copied link and an image download, with example data"
      className={cn("pointer-events-none relative select-none", className)}
    >
      <PlatformChartVisual compact />
      <div className="absolute top-12 right-3 w-64 rounded-lg border border-border bg-popover p-1.5 text-popover-foreground shadow-xl">
        <div className="flex items-center gap-2 px-2 py-1.5 text-xs font-semibold text-foreground">
          <Share2 className="size-3.5 text-landing-accent-text" />
          Share NORTHWIND
        </div>
        <div className="mx-1 mb-1.5 flex items-center gap-2 rounded-md border border-input bg-background px-2 py-1.5 text-[0.6875rem]">
          <Link2 className="size-3 shrink-0 text-muted-foreground" />
          <span className="min-w-0 flex-1 truncate text-muted-foreground">
            stockharvesting.com/charts?symbol=NORTHWIND
          </span>
          <span className="flex items-center gap-0.5 font-semibold text-landing-accent-text">
            <Check className="size-3" />
            Copied
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">
          <Download className="size-3.5 text-muted-foreground" />
          Download image
          <span className="ml-auto text-[0.625rem] text-muted-foreground">
            PNG
          </span>
        </div>
        <div className="flex items-center gap-2 px-2 py-1.5 text-xs text-foreground/80">
          <ImageIcon className="size-3.5 text-muted-foreground" />
          Copy image
        </div>
      </div>
    </div>
  );
}
