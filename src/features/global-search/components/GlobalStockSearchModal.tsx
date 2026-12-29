"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { Dialog, DialogOverlay, DialogPortal } from "@/components/ui/dialog";
import { cn } from "@/utils/cn";
import { useGlobalSearchShortcut } from "../hooks/use-global-search-shortcut";
import { useSearchModalStore } from "../stores/search-modal-store";
import { GlobalSearchPanel } from "./GlobalSearchPanel";

export function GlobalStockSearchModal() {
  const isOpen = useSearchModalStore((state) => state.isOpen);
  const triggerElement = useSearchModalStore((state) => state.triggerElement);
  const openModal = useSearchModalStore((state) => state.open);
  const closeModal = useSearchModalStore((state) => state.close);

  useGlobalSearchShortcut(() => openModal());

  const handleClose = () => {
    closeModal();
    triggerElement?.focus();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Popup
          data-slot="global-search-modal"
          aria-label="Search stocks"
          className={cn(
            "harvest-surface fixed z-50 flex flex-col overflow-hidden bg-card text-[0.9375rem] text-foreground shadow-2xl outline-none duration-100",
            "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            "sm:top-[9%] sm:left-1/2 sm:h-auto sm:max-h-[min(680px,82dvh)] sm:w-[calc(100%-2rem)] sm:max-w-[680px] sm:-translate-x-1/2 sm:rounded-[18px]",
            "max-sm:inset-0 max-sm:h-full max-sm:w-full",
          )}
        >
          <GlobalSearchPanel onClose={handleClose} />
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  );
}
