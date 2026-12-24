import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar, type LandingNavLink } from "./Navbar";

const PUBLIC_PAGE_NAV_LINKS: LandingNavLink[] = [
  { label: "Charts", href: "/charts" },
  { label: "Features", href: "/features" },
  { label: "How it Works", href: "/#workflow" },
  { label: "Stocks", href: "/#stocks" },
  { label: "About", href: "/about" },
];

type PublicPageShellProps = {
  children: ReactNode;
  links?: LandingNavLink[];
};

export function PublicPageShell({
  children,
  links = PUBLIC_PAGE_NAV_LINKS,
}: PublicPageShellProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-background font-sans text-foreground">
      <Navbar links={links} sticky />
      <main className="flex-1">
        <div className="landing-container py-10 sm:py-14">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
