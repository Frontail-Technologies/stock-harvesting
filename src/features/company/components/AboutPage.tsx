import Link from "next/link";
import { ArrowRight, BarChart3, BellRing, CandlestickChart, LineChart, ShieldCheck, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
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
    text: "Each week we highlight the stocks that match our screening methodology, so you start your review with a short list instead of thousands of charts.",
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
    text: "Keep the stocks you are following in watchlists and get a browser alert when a price level is reached.",
  },
];

const PRINCIPLES = [
  {
    title: "Research, not tips",
    text: "We show data, charts and historical results. We do not tell anyone what to buy or sell, and we never trade on your behalf.",
  },
  {
    title: "Honest about the data",
    text: "Prices come from a licensed market-data provider. We say what is covered today, and what is not, instead of promising coverage we do not have.",
  },
  {
    title: "Your data stays yours",
    text: "We collect only what the product needs and do not sell personal data.",
  },
];

export function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-14">
      <header className="flex flex-col gap-4">
        <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">About Stock Harvesting</p>
        <h1 className="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
          A focused place to research Indian stocks.
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Stock Harvesting helps investors and traders cut through thousands of listed stocks: it highlights the
          ones worth a closer look each week and lets you review each of them on a clean chart, with its history in
          one place.
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Link href="/charts" className={cn(buttonVariants({ variant: "default" }), "gap-1.5")}>
            Open free charts
            <ArrowRight className="size-4" />
          </Link>
          <Link href="/login" className={buttonVariants({ variant: "outline" })}>
            Create free account
          </Link>
        </div>
      </header>

      <section>
        <h2 className="text-xl font-semibold text-foreground sm:text-2xl">What you can do</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {CAPABILITIES.map((capability) => (
            <li key={capability.title} className="flex gap-3 rounded-xl border border-border bg-card p-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                <capability.icon className="size-4.5" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-foreground">{capability.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{capability.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground sm:text-2xl">Coverage today</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Stock Harvesting currently covers 5,000+ stocks listed on BSE (Bombay Stock Exchange), including BSE indices,
          sectors and industries. Prices are end-of-day and updated every trading day. Other exchanges are planned and
          will be listed here when they are available.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-foreground sm:text-2xl">How we work</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {PRINCIPLES.map((principle) => (
            <div key={principle.title} className="rounded-xl border border-border p-4">
              <ShieldCheck className="size-4.5 text-primary" />
              <p className="mt-2 text-sm font-semibold text-foreground">{principle.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{principle.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
          Stock Harvesting is a research tool and does not provide investment advice. Read our{" "}
          <Link href="/disclaimer" className="text-foreground underline underline-offset-2">
            Disclaimer
          </Link>
          .
        </p>
      </section>

      <section className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-foreground">Questions or feedback?</h2>
        <p className="mt-1 text-sm text-muted-foreground">We read every message.</p>
        <Link href="/contact" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-4")}>
          Contact us
        </Link>
      </section>
    </div>
  );
}
