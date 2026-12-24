import { AboutPage } from "@/features/company";
import { Footer, Navbar } from "@/features/landing/components";
import { buildPublicPageMetadata } from "@/features/legal";
import { PUBLIC_NAV_LINKS } from "@/features/landing/lib/public-nav-links";

export const metadata = buildPublicPageMetadata({
  title: "About Stock Harvesting",
  description:
    "Stock Harvesting is a research workspace for Indian investors: we sort thousands of stocks, keep charts and rankings up to date, and leave every decision to you.",
  path: "/about",
});

export default function Page() {
  return (
    <div className="landing-root flex min-h-dvh flex-col text-foreground">
      <Navbar links={PUBLIC_NAV_LINKS} sticky />
      <main className="flex-1">
        <AboutPage />
      </main>
      <Footer />
    </div>
  );
}
