import Link from "next/link";
import { ArrowRight, BarChart3, BellRing, CandlestickChart, LineChart, Share2, ShieldCheck, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PlatformChartVisual, PlatformHarvestTableVisual } from "@/features/marketing-visuals";
import { LANDING_COVERAGE, liveExchangeLabels } from "@/features/landing/lib/market-coverage";
import { cn } from "@/utils/cn";

const CAPABILITIES = [
  {
    icon: CandlestickChart,
    title: "Free charts",
    text: "Daily, weekly and monthly charts for Indian stocks, with drawing tools, snapshots and sharing. No account needed.",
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
    text: "Review indices, sectors and industries side by side and move straight into any stock's chart.",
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
  { value: LANDING_COVERAGE.stockCount, label: "Indian stocks covered" },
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

function Eyebrow({ children }: { children: string }) {
  return <p className="landing-eyebrow">{children}</p>;
}

export function AboutPage() {
  return (
    <div className="flex w-full flex-col gap-16 md:gap-24 lg:gap-30">
      <header className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="flex flex-col gap-4">
          <Eyebrow>About / Stock Harvesting</Eyebrow>
          <h1 className="text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
            Thousands of stocks. <span className="text-landing-accent-heading">One short list a week.</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Stock Harvesting screens Indian listed stocks every week, highlights the ones worth a closer look, and lets
            you review each of them on a clean chart with its history in one place.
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
        </div>
        <PlatformChartVisual compact />
      </header>

      <section className="grid grid-cols-2 gap-px overflow-hidden rounded-[3px] border border-border bg-border sm:grid-cols-4">
        {FACTS.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-1 bg-background px-5 py-6">
            <span className="text-2xl font-semibold tracking-tight text-landing-accent-heading sm:text-3xl">{fact.value}</span>
            <span className="font-mono text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
              {fact.label}
            </span>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-8">
        <div className="max-w-2xl">
          <Eyebrow>01 / How it narrows</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            From 5,000+ stocks to <span className="text-landing-accent-heading">the few worth a look</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Every week the whole market goes through the same screening. Most stocks drop out; the ones that
            stand out land on a short list you can open straight on a chart.
          </p>
        </div>
        <PlatformHarvestTableVisual />
      </section>

      <section className="flex flex-col gap-8">
        <div className="max-w-2xl">
          <Eyebrow>02 / The workspace</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            Everything for a stock review, <span className="text-landing-accent-heading">in one place</span>
          </h2>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-[3px] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((capability) => (
            <li key={capability.title} className="flex flex-col gap-3 bg-background p-6">
              <capability.icon className="size-5 text-landing-accent-text" />
              <span className="text-base font-semibold text-foreground">{capability.title}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{capability.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <Eyebrow>03 / How we work</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            Research, <span className="text-landing-accent-heading">not tips</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Stock Harvesting covers {LANDING_COVERAGE.stockCount} Indian stocks on {liveExchangeLabels()} today, including their indices, sectors and industries. Prices are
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
        <div className="flex flex-col divide-y divide-border rounded-[3px] border border-border">
          {PRINCIPLES.map((principle) => (
            <div key={principle.title} className="flex gap-4 p-5">
              <ShieldCheck className="size-5 shrink-0 text-landing-accent-text" />
              <div>
                <p className="text-sm font-semibold text-foreground">{principle.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{principle.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center rounded-[3px] border border-border px-6 py-14 text-center sm:px-12 sm:py-16">
        <span className="flex items-center gap-2" aria-hidden>
          <span className="size-1.5 bg-brand-gold" />
          <span className="h-px w-10 bg-brand-gold/60" />
          <span className="size-1.5 bg-brand-gold" />
        </span>
        <Eyebrow>Start here</Eyebrow>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
          Open any stock on a free chart
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
          No account needed for charts. Create a free account to see the weekly Harvest results.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/charts" className={cn(buttonVariants({ variant: "default", size: "lg" }), "gap-1.5")}>
            Open free charts
            <ArrowRight className="size-4" />
          </Link>
          <Link href="/contact" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}
