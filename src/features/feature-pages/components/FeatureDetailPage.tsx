import Link from "next/link";
import { ArrowRight, Check, CircleOff } from "lucide-react";
import {
  FaqAccordion,
  FinalCtaSection,
  LandingSectionHeading,
} from "@/features/landing/components";
import { HarvestField } from "@/features/landing/components/HarvestField";
import { LandingOpenWorkspaceLink } from "@/features/landing/components/LandingOpenWorkspaceLink";
import { LandingTitleText } from "@/features/landing/components/LandingSectionHeading";
import { Reveal } from "@/features/landing/components/Reveal";
import { cn } from "@/utils/cn";
import {
  buildFeaturePageHref,
  FEATURE_PAGES,
  type FeaturePage,
} from "../lib/feature-pages";
import { FeatureVisual } from "./FeatureVisual";
import { SpotArt } from "./SpotArt";

function AccessChip({ access }: { access: FeaturePage["access"] }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-card px-3 py-1 text-xs font-semibold text-landing-text-secondary">
      <Check className="size-3.5 text-brand-green" aria-hidden="true" />
      {access === "Free" ? "Free, no sign-up" : "Free with an account"}
    </span>
  );
}

function FeatureStructuredData({ feature }: { feature: FeaturePage }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: feature.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FeatureDetailPage({ feature }: { feature: FeaturePage }) {
  const related = FEATURE_PAGES.filter((item) => item.slug !== feature.slug);

  return (
    <div className="flex flex-col">
      <FeatureStructuredData feature={feature} />

      <section
        className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24"
        aria-labelledby="feature-heading"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        >
          <HarvestField className="absolute inset-0" columns={90} rows={26} />
        </div>

        <div className="landing-container relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="flex flex-col items-start">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-landing-text-muted"
            >
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/features" className="hover:text-foreground">
                Features
              </Link>
            </nav>
            <span className="feature-pill mt-6">{feature.name}</span>
            <h1
              id="feature-heading"
              className="landing-hero-title mt-5 text-balance"
            >
              <LandingTitleText title={feature.title} underline />
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-landing-text-secondary sm:text-lg">
              {feature.lead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {feature.access === "Free" ? (
                <Link
                  href="/charts"
                  className="landing-btn-primary landing-btn-lg inline-flex items-center gap-2"
                >
                  Open free charts
                  <ArrowRight className="size-4" />
                </Link>
              ) : (
                <LandingOpenWorkspaceLink />
              )}
              <Link
                href="/features"
                className="landing-btn-ghost landing-btn-lg inline-flex items-center"
              >
                All features
              </Link>
            </div>
            <div className="mt-6">
              <AccessChip access={feature.access} />
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="landing-feature-stage min-h-[20rem] sm:min-h-[26rem]">
              <div className="w-full">
                <FeatureVisual visual={feature.heroVisual} />
              </div>
            </div>
            <p className="mt-3 font-mono text-[0.6875rem] tracking-[0.08em] text-landing-text-muted">
              Example data
            </p>
          </Reveal>
        </div>
      </section>

      <section
        className="landing-section landing-tint"
        aria-labelledby="feature-benefits-heading"
      >
        <div className="landing-container">
          <LandingSectionHeading
            id="feature-benefits-heading"
            eyebrow="What it takes off your plate"
            title={feature.benefitsTitle}
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {feature.benefits.map((benefit) => (
              <li
                key={benefit.title}
                className="flex flex-col gap-5 rounded-3xl border border-landing-border bg-card p-6 transition-colors hover:border-brand-gold/60"
              >
                <SpotArt name={benefit.art} />
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-landing-text-secondary">
                    {benefit.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="landing-section"
        aria-labelledby="feature-steps-heading"
      >
        <div className="landing-container">
          <LandingSectionHeading
            id="feature-steps-heading"
            eyebrow="How it works"
            title={["Three steps, ", "no busywork", "."]}
          />
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {feature.steps.map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-3xl border border-landing-border bg-card p-6 sm:p-7"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-brand-gold font-mono text-sm font-bold text-brand-charcoal">
                  {index + 1}
                </span>
                <h3 className="landing-feature-title landing-feature-item-title mt-5">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-landing-text-secondary">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="landing-section landing-tint"
        aria-labelledby="feature-details-heading"
      >
        <div className="landing-container">
          <LandingSectionHeading
            id="feature-details-heading"
            eyebrow="Inside the product"
            title={["What you'll ", "actually see", "."]}
          />
          <div className="mt-12 flex flex-col gap-14 lg:gap-20">
            {feature.details.map((detail, index) => (
              <div
                key={detail.title}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
              >
                <div className={cn(index % 2 === 1 && "lg:order-2")}>
                  <h3 className="stock-section-title">{detail.title}</h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-landing-text-secondary">
                    {detail.text}
                  </p>
                </div>
                <div className="landing-feature-stage min-h-[18rem]">
                  <div className="w-full">
                    <FeatureVisual visual={detail.visual} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="landing-section"
        aria-labelledby="feature-limits-heading"
      >
        <div className="landing-container grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <LandingSectionHeading
            id="feature-limits-heading"
            eyebrow="Honest limits"
            title={["What it ", "is not", "."]}
            lead="Stock Harvesting is a research tool. It never tells you to buy or sell."
          />
          <div className="flex flex-col gap-3">
            {feature.limits.map((limit) => (
              <p
                key={limit}
                className="flex items-center gap-3 rounded-2xl border border-landing-border bg-card px-5 py-4 text-[0.9375rem] font-medium text-foreground"
              >
                <CircleOff
                  className="size-4 shrink-0 text-landing-text-muted"
                  aria-hidden="true"
                />
                {limit}
              </p>
            ))}
            <Link
              href="/disclaimer"
              className="mt-2 w-fit text-sm font-semibold text-landing-accent-text underline-offset-4 hover:underline"
            >
              Read the disclaimer
            </Link>
          </div>
        </div>
      </section>

      <section
        className="landing-section landing-tint"
        aria-labelledby="feature-faq-heading"
      >
        <div className="landing-container grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <LandingSectionHeading
              id="feature-faq-heading"
              eyebrow="FAQ"
              title={["Questions about ", feature.name.toLowerCase(), "?"]}
            />
          </div>
          <FaqAccordion items={feature.faq} />
        </div>
      </section>

      <section
        className="landing-section"
        aria-labelledby="feature-related-heading"
      >
        <div className="landing-container">
          <LandingSectionHeading
            id="feature-related-heading"
            eyebrow="More features"
            title={["Everything else we ", "do for you", "."]}
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {related.map((item) => (
              <li key={item.slug} className="min-w-0">
                <Link
                  href={buildFeaturePageHref(item.slug)}
                  className="group flex h-full flex-col gap-4 rounded-3xl border border-landing-border bg-card p-5 transition-colors hover:border-brand-gold focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:outline-none"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-brand-gold/15 text-landing-accent-text">
                    <item.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-1 flex-col gap-1.5">
                    <span className="text-[0.9375rem] font-semibold text-foreground">
                      {item.name}
                    </span>
                    <span className="text-sm leading-relaxed text-landing-text-secondary">
                      {item.summary}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">
                    Learn more
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
}
