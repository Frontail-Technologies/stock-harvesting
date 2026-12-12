import Link from "next/link";
import { Bug, Lightbulb, Mail, ShieldCheck, UserRound } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SUPPORT_EMAIL } from "@/features/legal";
import { cn } from "@/utils/cn";

const TOPICS = [
  {
    icon: UserRound,
    title: "Account and login",
    text: "Trouble signing in, verifying your email, or a request to delete your account.",
    subject: "Account help",
  },
  {
    icon: Bug,
    title: "Report a data or chart issue",
    text: "A price, chart or stock page that looks wrong. Include the stock symbol and the date.",
    subject: "Data issue",
  },
  {
    icon: Lightbulb,
    title: "Feedback and feature ideas",
    text: "Tell us what would make your research faster.",
    subject: "Feedback",
  },
  {
    icon: ShieldCheck,
    title: "Privacy requests and grievances",
    text: "Access, correction or deletion of your personal data, or a complaint about how we handle it.",
    subject: "Privacy request",
  },
];

function mailtoHref(subject: string): string {
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

export function ContactPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Contact us</h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          The fastest way to reach us is email. We usually reply within two working days.
        </p>
        <Link href={mailtoHref("Hello")} className={cn(buttonVariants({ variant: "default" }), "w-fit gap-1.5")}>
          <Mail className="size-4" />
          {SUPPORT_EMAIL}
        </Link>
      </header>

      <section>
        <h2 className="text-lg font-semibold text-foreground">What can we help with?</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {TOPICS.map((topic) => (
            <li key={topic.title}>
              <a
                href={mailtoHref(topic.subject)}
                className="flex h-full gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                  <topic.icon className="size-4.5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground">{topic.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{topic.text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <p className="text-xs leading-relaxed text-muted-foreground">
        We cannot give personal investment advice or tell you whether to buy or sell a stock. See our{" "}
        <Link href="/disclaimer" className="text-foreground underline underline-offset-2">
          Disclaimer
        </Link>
        .
      </p>
    </div>
  );
}
