import { ContactPage } from "@/features/company";
import { PublicPageShell } from "@/features/landing/components";
import { buildPublicPageMetadata } from "@/features/legal";

export const metadata = buildPublicPageMetadata({
  title: "Contact",
  description:
    "Contact Stock Harvesting for account help, data issues, feedback and privacy requests.",
  path: "/contact",
});

export default function Page() {
  return (
    <PublicPageShell>
      <ContactPage />
    </PublicPageShell>
  );
}
