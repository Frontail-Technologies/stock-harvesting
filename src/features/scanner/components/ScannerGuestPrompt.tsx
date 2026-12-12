import Link from "next/link";
import { Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export function ScannerGuestPrompt() {
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-[3px] border-b border-border/60 bg-primary/8 px-3 py-1.5">
      <p className="flex min-w-0 items-center gap-2 text-xs text-foreground">
        <Sparkles className="size-3.5 shrink-0 text-primary" />
        <span>
          Free chart view. Create a free account to see Harvest signals and backtest stats, and to save your
          drawings and watchlists.
        </span>
      </p>
      <div className="flex shrink-0 items-center gap-1.5">
        <Link href="/login" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
          Log in
        </Link>
        <Link href="/login" className={cn(buttonVariants({ variant: "default", size: "sm" }))}>
          Create free account
        </Link>
      </div>
    </div>
  );
}
