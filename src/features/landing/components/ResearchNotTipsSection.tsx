import Link from "next/link";
import { Ban, Scale, ShieldCheck } from "lucide-react";
import { LandingSectionHeading } from "./LandingSectionHeading";
import { Stagger, StaggerItem } from "./Reveal";

const PROMISES = [
  {
    icon: Ban,
    title: "No tips or calls",
    text: "We organise the data. We never say buy or sell.",
  },
  {
    icon: Scale,
    title: "No promised returns",
    text: "Past weeks don't predict the next one.",
  },
  {
    icon: ShieldCheck,
    title: "You decide",
    text: "Everything opens on a chart for your own review.",
  },
];

export function ResearchNotTipsSection() {
  return (
    <section
      id="trust"
      className="landing-section relative"
      aria-labelledby="trust-heading"
    >
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <LandingSectionHeading
          id="trust-heading"
          eyebrow="Our line"
          title={["Research, ", "not tips", "."]}
        />

        <Stagger className="mx-auto mt-12 grid max-w-5xl gap-10 md:grid-cols-3 md:gap-12">
          {PROMISES.map((promise) => (
            <StaggerItem key={promise.title} className="text-center md:text-left">
              <promise.icon className="size-5 text-landing-accent-text max-md:mx-auto" />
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
