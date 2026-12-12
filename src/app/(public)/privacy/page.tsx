import { PublicPageShell } from "@/features/landing/components";
import { buildPublicPageMetadata, PRIVACY_POLICY, LegalDocument } from "@/features/legal";

export const metadata = buildPublicPageMetadata({
  title: PRIVACY_POLICY.title,
  description: PRIVACY_POLICY.description,
  path: "/privacy",
});

export default function Page() {
  return (
    <PublicPageShell>
      <LegalDocument content={PRIVACY_POLICY} currentPath="/privacy" />
    </PublicPageShell>
  );
}
