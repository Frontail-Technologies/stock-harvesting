"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSessionStore } from "@/features/auth";

type StockAnalysisUnlockProps = {
  symbol: string;
};

const PERKS = [
  "This week's standouts",
  "Backtest history",
  "Watchlists and price alerts",
];

export function StockAnalysisUnlock({ symbol }: StockAnalysisUnlockProps) {
  const authStatus = useSessionStore((state) => state.status);

  if (authStatus === "authenticated") return null;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#141414] p-5 text-white sm:p-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgb(255_255_255/0.14)_1px,transparent_1px)] [background-size:14px_14px] [mask-image:linear-gradient(to_bottom_left,black,transparent_70%)]"
        aria-hidden="true"
      />
      <div className="relative flex flex-col gap-4">
        <h2 className="stock-card-title" style={{ color: "#ffffff" }}>
          Is {symbol}{" "}
          <span style={{ color: "var(--brand-gold)" }}>standing out</span> this
          week?
        </h2>
        <p className="text-sm leading-relaxed text-white/70">
          A free account shows whether it made this week&apos;s list, plus its
          past weeks and alerts.
        </p>
        <ul className="flex flex-col gap-2 text-sm text-white/85">
          {PERKS.map((perk) => (
            <li key={perk} className="flex items-center gap-2">
              <span
                className="size-1.5 shrink-0 rounded-full bg-brand-gold"
                aria-hidden="true"
              />
              {perk}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2 pt-1">
          <Link
            href="/login"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand-gold px-5 text-sm font-bold text-brand-charcoal transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414] focus-visible:outline-none"
          >
            Create free account
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/login"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 px-5 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:outline-none"
          >
            Log in
          </Link>
        </div>
      </div>
    </section>
  );
}
