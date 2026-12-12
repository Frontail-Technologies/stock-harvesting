"use client";

import Link from "next/link";
import { RotateCw } from "lucide-react";

export default function StockDetailError({ unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return (
    <main className="flex min-h-[70dvh] items-center justify-center bg-background px-6 py-16 text-foreground">
      <section className="flex max-w-md flex-col items-center text-center">
        <h1 className="text-2xl font-bold tracking-tight">Stock data is unavailable right now</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          We couldn&rsquo;t load this stock&rsquo;s prices. Please try again in a moment.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <RotateCw className="size-3.5" />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex h-9 items-center rounded-md border border-border px-4 text-sm font-medium transition hover:bg-muted"
          >
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
