import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { COMPANY_LINKS, LEGAL_LINKS } from "@/features/legal";

const FOOTER_GROUPS = [
  {
    label: "Product",
    links: [
      { label: "Charts", href: "/charts" },
      { label: "Features", href: "/#workspace" },
      { label: "How It Works", href: "/#workflow" },
      { label: "Stocks", href: "/#stocks" },
    ],
  },
  { label: "Company", links: COMPANY_LINKS },
  { label: "Legal", links: LEGAL_LINKS },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="landing-footer relative overflow-hidden">
      <p className="landing-footer-wordmark hidden md:block" aria-hidden="true">
        Stock Harvesting
      </p>

      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <div className="landing-footer-main">
          <div className="landing-footer-brand">
            <Link href="/" aria-label="Stock Harvesting home" className="w-fit">
              <BrandLogo size="sm" />
            </Link>
            <p className="landing-footer-description">
              Stock intelligence and chart review workspace built for focused
              market analysis.
            </p>
          </div>

          <div className="landing-footer-links flex-wrap gap-x-14 gap-y-8">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.label} className="landing-footer-group">
                <p className="landing-footer-group-label">{group.label}</p>
                <ul className="landing-footer-group-list">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="landing-footer-link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          Stock Harvesting is a research tool and does not provide investment
          advice. Market data may be delayed. Investing in securities involves
          risk. See the{" "}
          <Link
            href="/disclaimer"
            className="underline underline-offset-2 hover:text-foreground"
          >
            Disclaimer
          </Link>
          .
        </p>

        <div className="landing-footer-bottom">
          <p className="landing-footer-copyright">
            &copy; {year} Stock Harvesting. All rights reserved.
          </p>
          <p className="landing-footer-status">Stock Harvesting / {year}</p>
        </div>
      </div>
    </footer>
  );
}
