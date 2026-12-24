"use client";

import { useState, type FocusEvent } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/utils/cn";
import { buildFeaturePageHref, FEATURE_PAGES } from "../lib/feature-pages";
import { FeatureVisualPreview } from "./FeatureVisual";

export function FeaturesMenu({
  href,
  className,
}: {
  href: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(FEATURE_PAGES[0]);

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null))
      setOpen(false);
  }

  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={handleBlur}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <Link
        href={href}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          "landing-nav-link inline-flex items-center gap-1",
          className,
        )}
      >
        Features
        <ChevronDown
          className={cn("size-3.5 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </Link>

      <div
        className={cn(
          "absolute inset-x-0 top-full border-y border-landing-border bg-white shadow-[0_24px_60px_rgb(0_0_0_/0.08)] transition-[opacity,visibility] duration-150 dark:bg-landing-bg",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="landing-container grid gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <ul className="grid grid-cols-2 gap-1">
              {FEATURE_PAGES.map((feature) => (
                <li key={feature.slug}>
                  <Link
                    href={buildFeaturePageHref(feature.slug)}
                    onMouseEnter={() => setShown(feature)}
                    onFocus={() => setShown(feature)}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-start gap-3 rounded-2xl p-3 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-gold",
                      shown.slug === feature.slug
                        ? "bg-muted"
                        : "hover:bg-muted/60",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-9 shrink-0 items-center justify-center rounded-xl",
                        shown.slug === feature.slug
                          ? "bg-brand-gold text-brand-charcoal"
                          : "bg-brand-gold/15 text-landing-accent-text",
                      )}
                    >
                      <feature.icon className="size-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground">
                        {feature.name}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-landing-text-secondary">
                        {feature.summary}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/features"
              onClick={() => setOpen(false)}
              className="mt-4 ml-3 inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:underline"
            >
              All features
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="landing-feature-stage h-72 p-0" aria-hidden="true">
            <div key={shown.slug} className="landing-tab-swap h-full w-full">
              <FeatureVisualPreview visual={shown.heroVisual} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
