import type { Metadata } from "next";
import { LandingPage } from "@/features/landing";
import { LANDING_FAQ_ITEMS } from "@/features/landing/lib/landing-faq";
import {
  SITE_ALTERNATE_NAMES,
  SITE_DESCRIPTION,
  SITE_LOGO_PATH,
  SITE_NAME,
  absoluteUrl,
  getSiteUrl,
  getSocialProfiles,
} from "@/utils/seo";

const LANDING_TITLE = "Stock Research & Free Charts for Indian Stocks";
const LANDING_DESCRIPTION =
  "Stock Harvesting sorts thousands of Indian stocks for you: free charts, sector strength, weekly standouts, backtests and price alerts. Research, not tips.";
const SOCIAL_TITLE = `${SITE_NAME} | ${LANDING_TITLE}`;

export const metadata: Metadata = {
  title: { absolute: SOCIAL_TITLE },
  description: LANDING_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: SOCIAL_TITLE,
    description: LANDING_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: SOCIAL_TITLE,
    description: LANDING_DESCRIPTION,
  },
};

const siteUrl = getSiteUrl().toString();
const sameAs = getSocialProfiles();

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}#website`,
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAMES,
      url: siteUrl,
      description: SITE_DESCRIPTION,
      inLanguage: "en-IN",
      publisher: { "@id": `${siteUrl}#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}#organization`,
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAMES,
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(SITE_LOGO_PATH),
        width: 512,
        height: 512,
      },
      description: SITE_DESCRIPTION,
      areaServed: "IN",
      ...(sameAs.length > 0 ? { sameAs } : {}),
    },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      url: siteUrl,
      description: LANDING_DESCRIPTION,
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      publisher: { "@id": `${siteUrl}#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: LANDING_FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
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
