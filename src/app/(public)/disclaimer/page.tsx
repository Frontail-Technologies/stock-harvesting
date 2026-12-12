import { PublicPageShell } from "@/features/landing/components";
import { buildPublicPageMetadata, DISCLAIMER, LegalDocument } from "@/features/legal";

export const metadata = buildPublicPageMetadata({
  title: DISCLAIMER.title,
  description: DISCLAIMER.description,
  path: "/disclaimer",
});

export default function Page() {
  return (
    <PublicPageShell>
      <LegalDocument content={DISCLAIMER} currentPath="/disclaimer" />
    </PublicPageShell>
  );
}
