"use client";

import type { ReactNode } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { DashboardCardData } from "@/types/dashboard";
import { HarvestBars } from "./HarvestBars";

type HarvestFullViewDialogProps = {
  card: DashboardCardData | null;
  onClose: () => void;
  emptyState?: ReactNode;
};

export function HarvestFullViewDialog({ card, onClose, emptyState }: HarvestFullViewDialogProps) {
  return (
    <Dialog open={card !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex max-h-[85dvh] w-[min(96vw,900px)] max-w-[min(96vw,900px)] flex-col gap-3 rounded-[18px] p-5 sm:max-w-[min(96vw,900px)] sm:p-7">
        {card && (
          <>
            <DialogTitle className="pr-8 text-xl font-semibold tracking-tight">{card.title}</DialogTitle>
            <div className="min-h-0 flex-1 overflow-y-auto pr-1">
              <HarvestBars card={card} emptyState={emptyState} />
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
