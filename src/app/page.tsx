import type { Metadata } from "next";
import { LandingPage } from "@/features/landing";
import { SITE_NAME, absoluteUrl, getSiteUrl } from "@/utils/seo";

const LANDING_TITLE = "Weekly Stock Screening & Free Charts for Indian Stocks";
const LANDING_DESCRIPTION =
  "Stock Harvesting scans thousands of Indian stocks after every Friday close and gives you one short list to review, with free charts for every stock. Research tool, not investment advice.";
// Brand first: the root layout's `title.template` only applies to child segments, so
// without `absolute` the home page's <title> had no brand name in it at all.
const SOCIAL_TITLE = `${SITE_NAME} | ${LANDING_TITLE}`;
const SOCIAL_IMAGE = absoluteUrl("/images/logo-dark-cropped.png");

export const metadata: Metadata = {
  title: { absolute: SOCIAL_TITLE },
  description: LANDING_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SOCIAL_TITLE,
    description: LANDING_DESCRIPTION,
    url: "/",
    images: [{ url: SOCIAL_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SOCIAL_TITLE,
    description: LANDING_DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      // Tells Google the site's name for the search-result site-name line.
      "@type": "WebSite",
      name: SITE_NAME,
      alternateName: ["StockHarvesting", "stockharvesting.com"],
      url: getSiteUrl().toString(),
    },
    {
      "@type": "Organization",
      name: SITE_NAME,
      url: getSiteUrl().toString(),
      logo: SOCIAL_IMAGE,
    },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      url: getSiteUrl().toString(),
      description: LANDING_DESCRIPTION,
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LandingPage />
    </>
  );
}
