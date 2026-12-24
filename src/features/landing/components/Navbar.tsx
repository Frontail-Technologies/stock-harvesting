"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { FeaturesMenu } from "@/features/feature-pages/components/FeaturesMenu";
import { AccountMenu } from "@/features/layout/components/AccountMenu";
import { GlobalSearchMobileSheet } from "@/features/global-search/components/GlobalSearchMobileSheet";
import { GlobalSearchNavbarField } from "@/features/global-search/components/GlobalSearchNavbarField";
import { ThemeToggle } from "@/features/theme";
import { cn } from "@/utils/cn";
import { useLandingCta } from "../hooks/use-landing-cta";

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
  const cta = useLandingCta();
  const signedIn = cta.status === "authenticated";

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

          {!signedIn && (
            <ThemeToggle className="hidden border-0 bg-transparent shadow-none hover:bg-muted lg:inline-flex" />
          )}

          {!signedIn && (
            <Link
              href="/login"
              className={cn(
                "landing-nav-link hidden sm:inline-flex",
                cta.status === "loading" && "invisible",
              )}
            >
              Log in
            </Link>
          )}

          <Link
            href={signedIn ? cta.href : "/charts"}
            className={cn(
              "landing-btn-primary hidden h-10 items-center px-5 text-sm sm:inline-flex md:h-11",
              cta.status === "loading" && "invisible",
            )}
          >
            {signedIn ? cta.label : "Open free charts"}
          </Link>

          <div className={cn("flex items-center", !signedIn && "lg:hidden")}>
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
