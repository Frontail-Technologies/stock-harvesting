"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { FeaturesMenu } from "@/features/feature-pages/components/FeaturesMenu";
import { useSessionStore } from "@/features/auth";
import { AccountMenu } from "@/features/layout/components/AccountMenu";
import { GlobalSearchMobileSheet } from "@/features/global-search/components/GlobalSearchMobileSheet";
import { GlobalSearchNavbarField } from "@/features/global-search/components/GlobalSearchNavbarField";
import { ThemeToggle } from "@/features/theme";
import { cn } from "@/utils/cn";

export type LandingNavLink = { label: string; href: string };

const LANDING_NAV_LINKS: LandingNavLink[] = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#workflow" },
  { label: "Stocks", href: "#stocks" },
  { label: "About", href: "/about" },
];

type NavbarProps = {
  links?: LandingNavLink[];
  sticky?: boolean;
};

export function Navbar({
  links = LANDING_NAV_LINKS,
  sticky = false,
}: NavbarProps) {
  const signedIn = useSessionStore((state) => state.status === "authenticated");

  return (
    <header
      className={cn(
        "inset-x-0 z-50 bg-white dark:bg-landing-bg",
        sticky ? "sticky top-0" : "fixed top-0",
      )}
    >
      <div className="landing-container flex h-16 items-center gap-8 md:h-20">
        <Link href="/" aria-label="Stock Harvesting home" className="shrink-0">
          <BrandLogo size="sm" textClassName="text-xl md:text-2xl" />
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Main navigation"
        >
          {links.map((link) =>
            link.label === "Features" ? (
              <FeaturesMenu key={link.href} href={link.href} />
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="landing-nav-link"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden lg:block lg:w-60">
            <GlobalSearchNavbarField />
          </div>
          <div className="flex lg:hidden">
            <GlobalSearchMobileSheet className="rounded-md border border-landing-border" />
          </div>

          <div className="hidden lg:block signed-in:hidden">
            <ThemeToggle className="border-0 bg-transparent shadow-none hover:bg-muted" />
          </div>

          <div className="hidden items-center gap-2 sm:flex signed-in:hidden">
            <Link href="/login" className="landing-nav-link">
              Log in
            </Link>
            <Link
              href="/charts"
              className="landing-btn-primary inline-flex h-10 items-center px-5 text-sm md:h-11"
            >
              Open free charts
            </Link>
          </div>

          <div className="hidden sm:signed-in:block">
            <Link
              href="/dashboard"
              className="landing-btn-primary inline-flex h-10 items-center px-5 text-sm md:h-11"
            >
              Open dashboard
            </Link>
          </div>

          <div className="flex items-center lg:hidden signed-in:flex">
            <AccountMenu
              className="border border-landing-border"
              extraLinks={signedIn ? undefined : links}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
