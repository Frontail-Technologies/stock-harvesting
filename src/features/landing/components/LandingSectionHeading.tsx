import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";

export type LandingTitle = readonly [
  before: string,
  phrase: string,
  after: string,
];

export function LandingTitleText({
  title: [before, phrase, after],
  underline = false,
}: {
  title: LandingTitle;
  underline?: boolean;
}) {
  return (
    <>
      {before}
      <span className={cn("landing-mark", underline && "landing-mark-line")}>{phrase}</span>
      {after}
    </>
  );
}

export function LandingSectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = "center",
  className,
}: {
  id: string;
  eyebrow: string;
  title: LandingTitle;
  lead?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        centered ? "mx-auto max-w-3xl text-center" : "max-w-xl",
        className,
      )}
    >
      <Reveal>
        <p className="landing-eyebrow">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 id={id} className="landing-section-heading mt-4 text-balance">
          <LandingTitleText title={title} />
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              "landing-section-subheading mt-4",
              centered && "mx-auto max-w-lg",
            )}
          >
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}
