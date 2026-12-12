import Link from "next/link";
import { Ban, Scale, ShieldCheck } from "lucide-react";
import { LandingSectionHeading } from "./LandingSectionHeading";
import { Stagger, StaggerItem } from "./Reveal";

const PROMISES = [
  {
    icon: Ban,
    title: "No tips or calls",
    text: "We show what qualified. We never say buy or sell.",
  },
  {
    icon: Scale,
    title: "No promised returns",
    text: "Past weeks don't predict the next one.",
  },
  {
    icon: ShieldCheck,
    title: "You decide",
    text: "Every result opens on a chart for your own review.",
  },
];

export function ResearchNotTipsSection() {
  return (
    <section
      id="trust"
      className="landing-section landing-band relative border-y border-landing-border"
      aria-labelledby="trust-heading"
    >
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <LandingSectionHeading
          id="trust-heading"
          eyebrow="05 / Our line"
          title={["Research, ", "not tips", "."]}
        />

        <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
          {PROMISES.map((promise) => (
            <StaggerItem
              key={promise.title}
              className="rounded-2xl border border-landing-border bg-card p-6"
            >
              <promise.icon className="size-5 text-landing-accent-text" />
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {promise.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {promise.text}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          End-of-day exchange data. Not investment advice.{" "}
          <Link
            href="/disclaimer"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Read the disclaimer
          </Link>
        </p>
      </div>
    </section>
  );
}
