import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { buildFeaturePageHref, FEATURE_PAGES } from "../lib/feature-pages";
import { FeatureVignette } from "./FeatureVignette";

export function FeatureCards({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-5 md:grid-cols-2 xl:grid-cols-3", className)}>
      {FEATURE_PAGES.map((feature) => (
        <li key={feature.slug} className="min-w-0">
          <Link
            href={buildFeaturePageHref(feature.slug)}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-landing-border bg-card transition-colors hover:border-brand-gold focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:outline-none"
          >
            <div className="landing-feature-stage h-72 rounded-none p-0">
              <FeatureVignette vignette={feature.preview} />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-6">
              <span className="flex items-center gap-2">
                <feature.icon
                  className="size-4 text-landing-accent-text"
                  aria-hidden="true"
                />
                <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-landing-text-muted uppercase">
                  {feature.access === "Free" ? "Free" : "Free account"}
                </span>
              </span>
              <h2 className="landing-feature-title landing-feature-item-title">
                {feature.name}
              </h2>
              <p className="flex-1 text-sm leading-relaxed text-landing-text-secondary">
                {feature.summary}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-foreground">
                Learn more
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
