import { PublicPageShell } from "@/features/landing/components";
import { buildPublicPageMetadata, TERMS_OF_USE, LegalDocument } from "@/features/legal";

export const metadata = buildPublicPageMetadata({
  title: TERMS_OF_USE.title,
  description: TERMS_OF_USE.description,
  path: "/terms",
});

export default function Page() {
  return (
    <PublicPageShell>
      <LegalDocument content={TERMS_OF_USE} currentPath="/terms" />
    </PublicPageShell>
  );
}
