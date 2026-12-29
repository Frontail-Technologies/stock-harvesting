"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  ChartCandlestick,
  ChartColumn,
  ChartBarDecreasing,
  Search,
  type LucideIcon,
} from "lucide-react";
import { useSearchModalStore } from "@/features/global-search/stores/search-modal-store";
import { cn } from "@/utils/cn";

const ITEM_CLASS =
  "flex min-w-0 flex-col items-center justify-center gap-1 text-xs font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring";

type MobileNavLink = { label: string; href: string; icon: LucideIcon };

const LINKS_BEFORE_SEARCH: MobileNavLink[] = [
  { label: "Home", href: "/dashboard", icon: ChartColumn },
  { label: "Chart", href: "/charts", icon: ChartCandlestick },
];

const LINKS_AFTER_SEARCH: MobileNavLink[] = [
  { label: "Widgets", href: "/widget", icon: ChartBarDecreasing },
  { label: "Lists", href: "/watchlists", icon: Bookmark },
];

function NavIcon({ icon: Icon, active }: { icon: LucideIcon; active: boolean }) {
  return (
    <span
      className={cn(
        "flex h-8 w-13 items-center justify-center rounded-full",
        active && "bg-primary text-primary-foreground",
      )}
    >
      <Icon className="size-5" strokeWidth={1.8} />
    </span>
  );
}

function NavLink({ item, active }: { item: MobileNavLink; active: boolean }) {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(ITEM_CLASS, active && "font-semibold")}
    >
      <NavIcon icon={item.icon} active={active} />
      {item.label}
    </Link>
  );
}

export function MobileBottomNavigation() {
  const pathname = usePathname();
  const openSearch = useSearchModalStore((state) => state.open);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="grid h-18 grid-cols-5">
        {LINKS_BEFORE_SEARCH.map((item) => (
          <NavLink key={item.href} item={item} active={isActive(item.href)} />
        ))}
        <button type="button" onClick={(event) => openSearch(event.currentTarget)} className={ITEM_CLASS}>
          <NavIcon icon={Search} active={false} />
          Search
        </button>
        {LINKS_AFTER_SEARCH.map((item) => (
          <NavLink key={item.href} item={item} active={isActive(item.href)} />
        ))}
      </div>
    </nav>
  );
}
