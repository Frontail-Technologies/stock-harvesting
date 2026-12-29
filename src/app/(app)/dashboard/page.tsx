import { Suspense } from "react";
import { DashboardPage } from "@/features/dashboard";
import { AppPage, AppShell } from "@/features/layout";

export default function Dashboard() {
  return (
    <AppShell showMobileTopBar={false}>

      <AppPage className="px-3 pt-0 pb-4 md:px-7 md:pt-7 md:pb-10" contentClassName="max-w-[1624px] gap-0">
        <Suspense fallback={null}>
          <DashboardPage />
        </Suspense>
      </AppPage>
    </AppShell>
  );
}
