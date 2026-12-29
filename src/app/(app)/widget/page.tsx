import type { Metadata } from "next";
import { AppPage, AppShell } from "@/features/layout";
import { WidgetPage } from "@/features/widget";

export const metadata: Metadata = {
  title: "Widgets",
  description: "Quick view of stocks across your selected Segments.",
  alternates: {
    canonical: "/widget",
  },
};

export default function Page() {
  return (
    <AppShell>
      <AppPage className="px-3 pt-2 pb-6 md:px-7 md:pt-7 md:pb-10" contentClassName="max-w-[1624px]">
        <WidgetPage />
      </AppPage>
    </AppShell>
  );
}
