import Link from "next/link";
import { Check } from "lucide-react";
import { LandingOpenWorkspaceLink } from "./LandingOpenWorkspaceLink";
import { LandingSectionHeading } from "./LandingSectionHeading";
import { Reveal } from "./Reveal";

const FREE = [
  "Charts for every covered stock",
  "Stock pages with price history",
  "Snapshots and share links",
];
const ACCOUNT = [
  "Everything that's free",
  "Sector and index strength",
  "Weekly standouts",
  "Backtest history",
  "Watchlists and price alerts",
];

function PlanColumn({
  title,
  note,
  items,
  action,
}: {
  title: string;
  note: string;
  items: string[];
  action: React.ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <h3 className="landing-feature-title">{title}</h3>
      <p className="mt-1 text-sm text-landing-text-muted">{note}</p>
      <ul className="mt-6 flex flex-col gap-3 border-t border-landing-border pt-6">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-base text-landing-text-strong"
          >
            <Check className="mt-1 size-4 shrink-0 text-landing-accent-text" />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-8">{action}</div>
    </div>
  );
}

export function FreeVsAccountSection() {
  return (
    <section
      id="pricing"
      className="landing-section relative"
      aria-labelledby="pricing-heading"
    >
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <LandingSectionHeading
          id="pricing-heading"
          eyebrow="What it costs"
          title={["Start free. ", "Stay free", "."]}
        />

        <Reveal
          delay={0.1}
          className="mx-auto mt-14 grid max-w-4xl gap-14 md:grid-cols-2 md:gap-20"
        >
          <PlanColumn
            title="No sign-up"
            note="Open it and use it."
            items={FREE}
            action={
              <Link
                href="/charts"
                className="landing-btn-primary landing-btn-lg inline-flex items-center"
              >
                Open free charts
              </Link>
            }
          />
          <PlanColumn
            title="Free account"
            note="An email is all it takes."
            items={ACCOUNT}
            action={
              <LandingOpenWorkspaceLink className="landing-btn-ghost landing-btn-lg inline-flex items-center" />
            }
          />
        </Reveal>
      </div>
    </section>
  );
}
