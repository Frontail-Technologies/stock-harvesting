import { AboutPage } from "@/features/company";
import { Footer, Navbar } from "@/features/landing/components";
import { buildPublicPageMetadata } from "@/features/legal";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  absoluteUrl,
  getSiteUrl,
} from "@/utils/seo";
import { PUBLIC_NAV_LINKS } from "@/features/landing/lib/public-nav-links";

export const metadata = buildPublicPageMetadata({
  title: "About Stock Harvesting",
  description:
    "Stock Harvesting is a research workspace for Indian investors: we sort thousands of stocks, keep charts and rankings up to date, and leave every decision to you.",
  path: "/about",
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      name: `About ${SITE_NAME}`,
      url: absoluteUrl("/about"),
      description: SITE_DESCRIPTION,
      about: { "@id": `${getSiteUrl().toString()}#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: absoluteUrl("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: absoluteUrl("/about"),
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <div className="landing-root flex min-h-dvh flex-col text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar links={PUBLIC_NAV_LINKS} sticky />
      <main className="flex-1">
        <AboutPage />
      </main>
      <Footer />
    </div>
  );
}
