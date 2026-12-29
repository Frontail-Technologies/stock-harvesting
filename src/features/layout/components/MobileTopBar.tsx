"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { ThemeToggle } from "@/features/theme";
import { AccountMenu } from "./AccountMenu";

export function MobileTopBar({ children }: { children?: ReactNode }) {
  return (
    <div className="sticky top-0 z-30 flex items-center gap-1 bg-surface px-3 pt-[calc(0.375rem+env(safe-area-inset-top))] pb-1.5 md:hidden">
      <Link href="/dashboard" aria-label="Stock Harvesting home" className="flex size-9 shrink-0 items-center">
        <BrandLogo size="sm" className="h-8" markClassName="h-8" textClassName="hidden" />
      </Link>
      <div className="flex min-w-0 flex-1 items-center gap-1">{children}</div>
      <ThemeToggle className="size-10 shrink-0 border-0 text-foreground" />
      <AccountMenu className="size-10 shrink-0" />
    </div>
  );
}
