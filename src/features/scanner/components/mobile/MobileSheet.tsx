"use client";

import type { ReactNode } from "react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

type MobileSheetProps = {
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
};

export function MobileSheet({ title, open, onOpenChange, children }: MobileSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        onPointerDown={(event) => event.stopPropagation()}
        className="scanner-portal gap-0 rounded-t-[18px] border-t-0 bg-card p-0 text-[0.9375rem] text-foreground sm:hidden"
      >
        <SheetTitle className="shrink-0 px-4 pt-4 pb-2 text-lg font-semibold tracking-tight">{title}</SheetTitle>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          {children}
        </div>
      </SheetContent>
    </Sheet>
  );
}
