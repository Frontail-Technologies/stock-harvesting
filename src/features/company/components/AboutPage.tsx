import Link from "next/link";
import { ArrowRight, Ban, Database, Lock, ShieldCheck } from "lucide-react";
import { FeatureCards, SpotArt } from "@/features/feature-pages";
import {
  FinalCtaSection,
  LandingSectionHeading,
  MarketsSection,
} from "@/features/landing/components";
import { HarvestField } from "@/features/landing/components/HarvestField";
import { LandingTitleText } from "@/features/landing/components/LandingSectionHeading";
import { Reveal } from "@/features/landing/components/Reveal";
import {
  LANDING_COVERAGE,
  liveExchangeLabels,
} from "@/features/landing/lib/market-coverage";
import { UpdatesStackVisual } from "@/features/marketing-visuals";

const FACTS = [
  { value: LANDING_COVERAGE.stockCount, label: "Indian stocks covered" },
  { value: liveExchangeLabels(), label: "Live today" },
  { value: "Every Friday", label: "Rankings and standouts" },
  { value: "Free", label: "Charts, no sign-up" },
];

const STORY = [
  {
    art: "funnel" as const,
    eyebrow: "The problem",
    title: "Too many charts, too little time",
    text: "Thousands of listed stocks, and most people have an hour a week. Scanning them one by one doesn't work.",
  },
  {
    art: "clipboard" as const,
    eyebrow: "Our approach",
    title: "Sort first, review second",
    text: "We do the sorting every week: sector strength, standouts and history, kept up to date for you.",
  },
  {
    art: "chart-highlight" as const,
    eyebrow: "What you get",
    title: "A short list and a clean chart",
    text: "You spend your time reviewing what matters, and you make every decision yourself.",
  },
];

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Research, not tips",
    text: "We show data, charts and history. We never tell anyone what to buy or sell.",
  },
  {
    icon: Database,
    title: "Honest about the data",
    text: "Prices come from a licensed market-data provider. We say what's covered today, not what might be.",
  },
  {
    icon: Lock,
    title: "Your data stays yours",
    text: "We collect only what the product needs and never sell personal data.",
  },
  {
    icon: Ban,
    title: "We never trade for you",
    text: "Stock Harvesting has no access to your broker account or your money.",
  },
];

export function AboutPage() {
  return (
    <div className="flex flex-col">
      <section
        className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-20"
        aria-labelledby="about-heading"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        >
          <HarvestField className="absolute inset-0" columns={90} rows={26} />
        </div>

        <div className="landing-container relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="flex flex-col items-start">
            <span className="feature-pill">About us</span>
            <h1
              id="about-heading"
              className="landing-hero-title mt-5 text-balance"
            >
              <LandingTitleText
                title={["We do the ", "research legwork", "."]}
                underline
              />
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-landing-text-secondary sm:text-lg">
              Stock Harvesting is a research workspace for Indian investors. We
              sort thousands of stocks, keep charts and rankings up to date, and
              leave every decision to you.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/charts"
                className="landing-btn-primary landing-btn-lg inline-flex items-center gap-2"
              >
                Open free charts
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/contact"
                className="landing-btn-ghost landing-btn-lg inline-flex items-center"
              >
                Contact us
              </Link>
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="landing-feature-stage min-h-[22rem]">
              <UpdatesStackVisual className="mx-auto w-full max-w-md" />
            </div>
            <p className="mt-3 font-mono text-[0.6875rem] tracking-[0.08em] text-landing-text-muted">
              Example data
            </p>
          </Reveal>
        </div>

        <div className="landing-container relative mt-14">
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="rounded-3xl border border-landing-border bg-card px-6 py-5"
              >
                <dt className="font-mono text-[0.6875rem] tracking-[0.14em] text-landing-text-muted uppercase">
                  {fact.label}
                </dt>
                <dd className="feature-card-title mt-2 text-[1.75rem]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        className="feature-band landing-tint"
        aria-labelledby="about-story-heading"
      >
        <div className="landing-container">
          <LandingSectionHeading
            id="about-story-heading"
            eyebrow="Why we built it"
            title={["Research shouldn't ", "eat your week", "."]}
          />
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {STORY.map((item, index) => (
              <li
                key={item.title}
                className="flex flex-col gap-5 rounded-3xl border border-landing-border bg-card p-7"
              >
                <div className="flex items-center justify-between">
                  <SpotArt name={item.art} />
                  <span className="font-mono text-sm text-landing-text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-landing-accent-text uppercase">
                    {item.eyebrow}
                  </p>
                  <h3 className="feature-card-title mt-2">{item.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-landing-text-secondary">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="feature-band"
        aria-labelledby="about-features-heading"
      >
        <div className="landing-container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <LandingSectionHeading
              id="about-features-heading"
              eyebrow="What we do for you"
              title={["Six ways we ", "save you time", "."]}
            />
            <Link
              href="/features"
              className="inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:underline"
            >
              All features
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <FeatureCards className="mt-10" />
          <p className="mt-4 font-mono text-[0.6875rem] tracking-[0.08em] text-landing-text-muted">
            Example data
          </p>
        </div>
      </section>

      <section
        className="feature-band landing-tint"
        aria-labelledby="about-principles-heading"
      >
        <div className="landing-container grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <LandingSectionHeading
              id="about-principles-heading"
              eyebrow="How we work"
              title={["Research, ", "not tips", "."]}
              lead="Stock Harvesting is a research tool and does not provide investment advice."
            />
            <Link
              href="/disclaimer"
              className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
            >
              Read the disclaimer
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-landing-border bg-landing-border sm:grid-cols-2">
            {PRINCIPLES.map((item) => (
              <li key={item.title} className="flex gap-4 bg-card p-6 sm:p-7">
                <item.icon
                  className="mt-0.5 size-6 shrink-0 text-landing-accent-text"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-landing-text-secondary">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <MarketsSection />

      <FinalCtaSection />
    </div>
  );
}
