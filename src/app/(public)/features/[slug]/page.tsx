import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  buildFeaturePageHref,
  FEATURE_PAGES,
  FeatureDetailPage,
  getFeaturePage,
} from "@/features/feature-pages";
import { Footer, Navbar } from "@/features/landing/components";
import { buildPublicPageMetadata } from "@/features/legal";
import { PUBLIC_NAV_LINKS } from "@/features/landing/lib/public-nav-links";

type RouteParams = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): RouteParams[] {
  return FEATURE_PAGES.map((feature) => ({ slug: feature.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const feature = getFeaturePage(slug);
  if (!feature)
    return {
      title: "Feature Not Found",
      robots: { index: false, follow: false },
    };

  return buildPublicPageMetadata({
    title: feature.metaTitle,
    description: feature.metaDescription,
    path: buildFeaturePageHref(feature.slug),
  });
}

export default async function FeatureRoute({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const feature = getFeaturePage(slug);
  if (!feature) notFound();

  return (
    <div className="landing-root flex min-h-dvh flex-col text-foreground">
      <Navbar links={PUBLIC_NAV_LINKS} sticky />
      <main className="flex-1">
        <FeatureDetailPage feature={feature} />
      </main>
      <Footer />
    </div>
  );
}
