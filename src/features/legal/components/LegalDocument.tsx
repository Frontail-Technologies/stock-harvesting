import Link from "next/link";
import { formatMediumDate } from "@/features/dashboard/lib/format-as-of-date";
import { cn } from "@/utils/cn";
import { LEGAL_LAST_UPDATED, LEGAL_LINKS } from "../constants";
import type { LegalDocumentContent } from "../types";

type LegalDocumentProps = {
  content: LegalDocumentContent;
  currentPath: string;
};

export function LegalDocument({ content, currentPath }: LegalDocumentProps) {
  return (
    <article className="w-full">
      <header className="border-b border-border pb-6">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{content.title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: {formatMediumDate(LEGAL_LAST_UPDATED)}</p>
      </header>

      <div className="mt-6 flex max-w-3xl flex-col gap-3">
        {content.intro.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed text-foreground/90">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-8 flex max-w-3xl flex-col gap-8">
        {content.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-lg font-semibold text-foreground">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
            {section.items && (
              <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <nav aria-label="Legal" className="mt-12 flex flex-wrap gap-2 border-t border-border pt-6">
        {LEGAL_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={link.href === currentPath ? "page" : undefined}
            className={cn(
              "rounded-full border border-border px-3 py-1 text-xs font-medium transition-colors",
              link.href === currentPath
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </article>
  );
}
