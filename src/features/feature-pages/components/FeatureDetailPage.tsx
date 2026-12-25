import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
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
import { absoluteUrl } from "@/utils/seo";
import {
  buildFeaturePageHref,
  getFeaturePage,
  type FeaturePage,
} from "../lib/feature-pages";
import { FeatureVisual } from "./FeatureVisual";
import { FeatureVignette } from "./FeatureVignette";
import { SpotArt } from "./SpotArt";

const BENTO_WIDTHS = ["lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];

function FeatureStructuredData({ feature }: { feature: FeaturePage }) {
  const pageUrl = absoluteUrl(buildFeaturePageHref(feature.slug));
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Features",
            item: absoluteUrl("/features"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: feature.name,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: feature.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function Hero({ feature }: { feature: FeaturePage }) {
  return (
    <section
      className="relative overflow-hidden pt-10 pb-16 md:pt-14 md:pb-20"
      aria-labelledby="feature-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]"
        aria-hidden="true"
      >
        <HarvestField className="absolute inset-0" columns={90} rows={26} />
      </div>

      <div className="landing-container relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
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
          <span className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-card px-3 py-1 text-xs font-semibold text-landing-text-secondary">
            <Check className="size-3.5 text-brand-green" aria-hidden="true" />
            {feature.access === "Free"
              ? "Free, no sign-up"
              : "Free with an account"}
          </span>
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
  );
}

function Benefits({ feature }: { feature: FeaturePage }) {
  return (
    <section
      className="feature-band landing-tint"
      aria-labelledby="feature-benefits-heading"
    >
      <div className="landing-container">
        <LandingSectionHeading
          id="feature-benefits-heading"
          eyebrow="What it takes off your plate"
          title={feature.benefitsTitle}
        />
        <ul className="mt-10 grid gap-5 lg:grid-cols-12">
          {feature.benefits.map((benefit, index, all) => {
            const wide = index === all.length - 1;
            return (
              <li
                key={benefit.title}
                className={cn(
                  "flex flex-col overflow-hidden rounded-3xl",
                  wide
                    ? "border border-white/10 bg-[#141414] text-white lg:col-span-12 lg:flex-row"
                    : cn(
                        "border border-landing-border bg-card",
                        BENTO_WIDTHS[index % BENTO_WIDTHS.length],
                      ),
                )}
              >
                <div
                  className={cn(
                    "p-6 sm:p-8",
                    wide &&
                      "lg:flex lg:w-2/5 lg:flex-col lg:justify-center lg:p-12",
                  )}
                >
                  <h3
                    className={cn(
                      "feature-card-title",
                      wide && "lg:text-[1.75rem]",
                    )}
                    style={wide ? { color: "#ffffff" } : undefined}
                  >
                    {benefit.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 max-w-lg text-[0.9375rem] leading-relaxed",
                      wide ? "text-white/70" : "text-landing-text-secondary",
                    )}
                  >
                    {benefit.text}
                  </p>
                </div>
                <div
                  className={cn(
                    "landing-feature-stage mt-auto h-72 rounded-none p-0 sm:h-80",
                    wide && "lg:mt-0 lg:h-96 lg:w-3/5",
                  )}
                >
                  <FeatureVignette vignette={benefit.visual} />
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 font-mono text-[0.6875rem] tracking-[0.08em] text-landing-text-muted">
          Example data
        </p>
      </div>
    </section>
  );
}

function Capabilities({ feature }: { feature: FeaturePage }) {
  return (
    <section
      className="feature-band"
      aria-labelledby="feature-capabilities-heading"
    >
      <div className="landing-container">
        <LandingSectionHeading
          id="feature-capabilities-heading"
          eyebrow="Everything it does"
          title={feature.capabilitiesTitle}
        />
        <ul className="mt-10 grid border-t border-landing-border md:grid-cols-2 md:gap-x-10">
          {feature.capabilities.map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-4 border-b border-landing-border py-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-gold/15 text-landing-accent-text">
                <item.icon className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-base font-semibold text-foreground">
                  {item.title}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-landing-text-secondary">
                  {item.text}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Audience({ feature }: { feature: FeaturePage }) {
  return (
    <section
      className="feature-band landing-tint"
      aria-labelledby="feature-audience-heading"
    >
      <div className="landing-container">
        <LandingSectionHeading
          id="feature-audience-heading"
          eyebrow="Who it's for"
          title={feature.audienceTitle}
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {feature.audience.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-5 rounded-3xl border border-landing-border bg-card p-6"
            >
              <SpotArt name={item.art} />
              <h3 className="feature-card-title">{item.title}</h3>
              <ul className="flex flex-col divide-y divide-landing-border border-t border-landing-border">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 py-2.5 text-sm text-landing-text-body"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-landing-accent-text"
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Connects({ feature }: { feature: FeaturePage }) {
  return (
    <section
      className="feature-band"
      aria-labelledby="feature-connects-heading"
    >
      <div className="landing-container">
        <LandingSectionHeading
          id="feature-connects-heading"
          eyebrow="Works with"
          title={["Better ", "together", "."]}
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {feature.connects.map((item) => {
            const other = getFeaturePage(item.slug);
            if (!other) return null;
            return (
              <li key={item.slug} className="min-w-0">
                <Link
                  href={buildFeaturePageHref(other.slug)}
                  className="group flex h-full flex-col gap-4 rounded-3xl border border-landing-border bg-card p-6 transition-colors hover:border-brand-gold focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:outline-none"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-brand-gold text-brand-charcoal">
                    <other.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-1 flex-col gap-1.5">
                    <span className="feature-card-title">{other.name}</span>
                    <span className="text-[0.9375rem] leading-relaxed text-landing-text-secondary">
                      {item.text}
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
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Limits({ feature }: { feature: FeaturePage }) {
  return (
    <section
      className="feature-band landing-tint"
      aria-labelledby="feature-limits-heading"
    >
      <div className="landing-container grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <LandingSectionHeading
            id="feature-limits-heading"
            eyebrow="Honest limits"
            title={["What it ", "is not", "."]}
            lead="Stock Harvesting is a research tool. Here's what that means for this feature."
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
          {feature.limits.map((item) => (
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
  );
}

function Faq({ feature }: { feature: FeaturePage }) {
  return (
    <section className="feature-band" aria-labelledby="feature-faq-heading">
      <div className="landing-container grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <LandingSectionHeading
            id="feature-faq-heading"
            eyebrow="FAQ"
            title={["Questions, ", "answered", "."]}
            lead={`Short answers about ${feature.name.toLowerCase()}.`}
          />
        </div>
        <FaqAccordion items={feature.faq} />
      </div>
    </section>
  );
}

export function FeatureDetailPage({ feature }: { feature: FeaturePage }) {
  return (
    <div className="flex flex-col">
      <FeatureStructuredData feature={feature} />
      <Hero feature={feature} />
      <Benefits feature={feature} />
      <Capabilities feature={feature} />
      <Audience feature={feature} />
      <Connects feature={feature} />
      <Limits feature={feature} />
      <Faq feature={feature} />
      <FinalCtaSection />
    </div>
  );
}
