import Link from "next/link";
import { ArrowRight, BarChart3, BellRing, CandlestickChart, LineChart, Share2, ShieldCheck, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CandleLineArt, HarvestReviewVisual, NoiseToShortlistVisual } from "@/features/marketing-visuals";
import { cn } from "@/utils/cn";

const CAPABILITIES = [
  {
    icon: CandlestickChart,
    title: "Free charts",
    text: "Daily, weekly and monthly charts for BSE stocks, with drawing tools, snapshots and sharing. No account needed.",
  },
  {
    icon: Star,
    title: "Weekly Harvest results",
    text: "Each week we highlight the stocks that match our screening methodology, so you start with a short list instead of thousands of charts.",
  },
  {
    icon: BarChart3,
    title: "Backtest history",
    text: "See how the screening would have behaved on a stock's own past data before you spend time on it.",
  },
  {
    icon: LineChart,
    title: "Segments and sectors",
    text: "Review BSE indices, sectors and industries side by side and move straight into any stock's chart.",
  },
  {
    icon: BellRing,
    title: "Watchlists and alerts",
    text: "Keep the stocks you follow in watchlists and get a browser alert when a price level is reached.",
  },
  {
    icon: Share2,
    title: "Snapshot and share",
    text: "Capture a clean image of any chart, or share a link that opens the same stock and view.",
  },
];

const FACTS = [
  { value: "5,000+", label: "BSE stocks covered" },
  { value: "Weekly", label: "Harvest results" },
  { value: "Daily", label: "Price updates" },
  { value: "Free", label: "Charts, no account needed" },
];

const PRINCIPLES = [
  {
    title: "Research, not tips",
    text: "We show data, charts and historical results. We do not tell anyone what to buy or sell, and we never trade on your behalf.",
  },
  {
    title: "Honest about the data",
    text: "Prices come from a licensed market-data provider. We say what is covered today instead of promising coverage we do not have.",
  },
  {
    title: "Your data stays yours",
    text: "We collect only what the product needs and do not sell personal data.",
  },
];

export function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 sm:gap-24">
      <header className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="flex flex-col gap-4">
          <span className="w-fit rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            Stock research for Indian investors
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
            A focused place to find <span className="marketing-title-highlight">strong stocks</span>.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Stock Harvesting cuts through thousands of listed stocks: every week it highlights the ones worth a closer
            look, and lets you review each of them on a clean chart with its history in one place.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Link href="/charts" className={cn(buttonVariants({ variant: "default", size: "lg" }), "gap-1.5")}>
              Open free charts
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/login" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Create free account
            </Link>
          </div>
          <p className="text-xs text-muted-foreground">Charts are free. No card needed.</p>
        </div>
        <HarvestReviewVisual />
      </header>

      <section className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
        {FACTS.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-1 bg-background px-5 py-6">
            <span className="text-2xl font-semibold tracking-tight text-brand-gold sm:text-3xl">{fact.value}</span>
            <span className="text-sm text-muted-foreground">{fact.label}</span>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            Stop scrolling <span className="marketing-title-line">5,000 charts</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Tips in chat groups, &quot;top 5&quot; videos, a dozen screener tabs and a spreadsheet nobody updates.
            Stock Harvesting replaces the noise with one weekly shortlist you can actually review.
          </p>
        </div>
        <NoiseToShortlistVisual />
      </section>

      <section className="flex flex-col gap-8">
        <h2 className="mx-auto max-w-2xl text-center text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
          What Stock Harvesting gives you, <span className="marketing-title-line">stock by stock</span>
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((capability) => (
            <li key={capability.title} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-gold/12 text-brand-gold">
                <capability.icon className="size-5" />
              </span>
              <span className="text-base font-semibold text-foreground">{capability.title}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{capability.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            How we <span className="marketing-title-line">work</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Stock Harvesting covers 5,000+ BSE stocks today, including BSE indices, sectors and industries. Prices are
            end-of-day and updated every trading day. Other exchanges will be listed when they are available.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Stock Harvesting is a research tool and does not provide investment advice. Read our{" "}
            <Link href="/disclaimer" className="text-foreground underline underline-offset-2">
              Disclaimer
            </Link>
            .
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {PRINCIPLES.map((principle) => (
            <div key={principle.title} className="flex gap-4 rounded-2xl border border-border p-5">
              <ShieldCheck className="size-5 shrink-0 text-brand-gold" />
              <div>
                <p className="text-sm font-semibold text-foreground">{principle.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{principle.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden rounded-3xl border border-brand-gold/20 bg-card px-6 py-14 text-center sm:px-12 sm:py-16">
        <CandleLineArt className="-z-10 text-brand-gold/15" />
        <h2 className="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
          Start with a <span className="marketing-title-line">free chart</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
          Open any BSE stock on a clean chart, no account needed. Create a free account to see the weekly Harvest
          results.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/charts" className={cn(buttonVariants({ variant: "default", size: "lg" }), "gap-1.5")}>
            Open free charts
            <ArrowRight className="size-4" />
          </Link>
          <Link href="/contact" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Talk to us
          </Link>
        </div>
      </section>
    </div>
  );
}
