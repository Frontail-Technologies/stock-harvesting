"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/ui/brand-logo";
import { GlobalSearchNavbarField } from "@/features/global-search/components/GlobalSearchNavbarField";
import { ThemeToggle } from "@/features/theme";
import { cn } from "@/utils/cn";
import { AccountMenu } from "./AccountMenu";

type NavItem = {
  label: string;
  href: string;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Charts", href: "/charts" },
  { label: "Widgets", href: "/widget" },
  { label: "Watchlists", href: "/watchlists" },
];

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 hidden shrink-0 border-b border-border bg-card text-foreground md:block">
      <div className="mx-auto flex h-16 w-full max-w-[1680px] items-center gap-3 px-4 lg:gap-6 lg:px-7">
        <Link href="/dashboard" aria-label="Stock Harvesting home" className="flex shrink-0 items-center">
          <BrandLogo
            size="sm"
            className="h-9"
            markClassName="h-9"
            textClassName="hidden text-[1.1875rem] lg:inline-flex"
          />
        </Link>

        <nav aria-label="Main" className="flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex h-11 items-center rounded-[10px] px-3 text-[0.9375rem] whitespace-nowrap text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring lg:px-3.5",
                  isActive && "bg-muted font-semibold",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
          <GlobalSearchNavbarField className="h-11 min-w-0 max-w-65 flex-1 rounded-[10px] border-0 bg-muted px-3.5 text-[0.9375rem] hover:bg-accent" />
          <ThemeToggle className="size-11 shrink-0 border-0 text-foreground" />
          <AccountMenu className="size-10 shrink-0" />
        </div>
      </div>
    </header>
  );
}
