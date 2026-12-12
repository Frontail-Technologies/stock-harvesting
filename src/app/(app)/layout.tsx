import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CurrencyProvider } from "@/features/currency";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AppRouteLayout({ children }: { children: ReactNode }) {
  return <CurrencyProvider>{children}</CurrencyProvider>;
}
