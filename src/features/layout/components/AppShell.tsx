import type { ReactNode } from "react";
import { AuthGuard } from "@/features/auth";
import { AppHeader } from "./AppHeader";
import { MobileBottomNavigation } from "./MobileBottomNavigation";
import { MobileTopBar } from "./MobileTopBar";

type AppShellProps = {
  children: ReactNode;
  showMobileTopBar?: boolean;
};

export function AppShell({ children, showMobileTopBar = true }: AppShellProps) {
  return (
    <div className="harvest-ui contents">
      <AuthGuard>
        <div className="flex min-h-full flex-1 flex-col bg-surface text-foreground">
          <AppHeader />
          {showMobileTopBar && <MobileTopBar />}
          <main className="flex flex-1 flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
            {children}
          </main>
          <MobileBottomNavigation />
        </div>
      </AuthGuard>
    </div>
  );
}
