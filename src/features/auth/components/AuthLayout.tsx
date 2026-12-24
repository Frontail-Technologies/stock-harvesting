"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { HarvestField } from "@/features/landing/components/HarvestField";
import { AuthShowcase } from "./AuthShowcase";

function BackHomeLink({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Back to home"
      className={`flex size-10 items-center justify-center rounded-full border border-landing-border bg-card text-foreground shadow-sm transition-colors hover:border-brand-gold focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:outline-none ${className ?? ""}`}
    >
      <ArrowLeft className="size-4" />
    </Link>
  );
}

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="login-split bg-landing-bg">
      <div className="login-visual">
        <div
          className="pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)] dark:opacity-35"
          aria-hidden="true"
        >
          <HarvestField className="absolute inset-0" columns={56} rows={64} />
        </div>
        <div className="relative flex h-full min-h-dvh flex-col p-6 xl:p-8">
          <div className="flex items-center justify-between">
            <BackHomeLink />
            <BrandLogo
              size="sm"
              className="h-9 gap-1.5"
              markClassName="h-9"
              textClassName="text-xl"
            />
          </div>

          <div className="flex flex-1 flex-col items-center justify-center py-6">
            <div className="w-full max-w-[34rem]">
              <p className="login-showcase-title">
                Thousands of stocks,{" "}
                <span className="landing-mark">sorted</span>.
              </p>
              <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-landing-text-secondary">
                Charts, sector strength, weekly standouts and alerts, kept up to
                date for you.
              </p>
              <AuthShowcase className="mt-8" />
              <p className="mt-4 font-mono text-[0.6875rem] tracking-[0.08em] text-landing-text-muted">
                Example data
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="login-auth min-w-0">
        <BackHomeLink className="absolute top-4 left-4 lg:hidden" />
        <div className="login-auth-surface min-w-0">{children}</div>
        <nav aria-label="Legal" className="login-legal">
          <Link href="/terms" className="hover:text-foreground">
            Terms
          </Link>
          <Link href="/privacy" className="hover:text-foreground">
            Privacy
          </Link>
        </nav>
      </div>
    </div>
  );
}
