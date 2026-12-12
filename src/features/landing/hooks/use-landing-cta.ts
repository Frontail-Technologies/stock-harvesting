"use client";

import { useSessionStore } from "@/features/auth";

export type LandingCtaStatus = "loading" | "authenticated" | "unauthenticated";

export type LandingCta = {
  status: LandingCtaStatus;
  href: string;
  label: string;
};

export function useLandingCta(): LandingCta {
  const status = useSessionStore((state) => state.status);

  if (status === "authenticated") {
    return { status: "authenticated", href: "/dashboard", label: "Open dashboard" };
  }

  if (status === "unknown") {
    return { status: "loading", href: "/login", label: "Create free account" };
  }

  return { status: "unauthenticated", href: "/login", label: "Create free account" };
}
