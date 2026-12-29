"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import type { DashboardCardData } from "@/types/dashboard";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { cn } from "@/utils/cn";
import { useDashboardUiStore } from "../stores/dashboard-ui-store";
import { HarvestBars } from "./HarvestBars";
import { HarvestBarsSkeleton } from "./HarvestBarsSkeleton";
import { HarvestFullViewDialog } from "./HarvestFullViewDialog";

const COLLAPSED_COUNT = 8;
const SKELETON_TITLES = ["Index Harvest", "Sector Harvest", "Industry Harvest", "Stock Harvest"];
const SECTION_CLASS = "rounded-[18px] bg-card px-4 pt-4 pb-2 text-card-foreground md:px-7 md:pt-5 md:pb-3";
const GRID_CLASS = "grid items-start gap-x-9 gap-y-6 md:grid-cols-2 xl:grid-cols-4";
const TITLE_CLASS = "text-xl leading-snug font-semibold tracking-tight md:text-lg";

function EmptyList({ card, onClearFilters }: { card: DashboardCardData; onClearFilters: (() => void) | null }) {
  return (
    <div className="py-3 text-sm text-muted-foreground">
      <p>Nothing in {card.title} for this selection.</p>
      {onClearFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-1 min-h-11 cursor-pointer font-medium text-foreground hover:underline"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}

export function HarvestLists({
  cards,
  onClearFilters,
}: {
  cards: DashboardCardData[];
  onClearFilters: (() => void) | null;
}) {
  const [activeCardId, setActiveCardId] = useState(cards[0]?.id ?? "");
  const expandedPanelId = useDashboardUiStore((state) => state.expandedPanelId);
  const openExpandedPanel = useDashboardUiStore((state) => state.openExpandedPanel);
  const closeExpandedPanel = useDashboardUiStore((state) => state.closeExpandedPanel);

  return (
    <section aria-label="Harvest rankings" className={SECTION_CLASS}>
      <div className="md:hidden">
        <h2 className={TITLE_CLASS}>{cards.find((card) => card.id === activeCardId)?.title}</h2>
        <SegmentedControl
          label="Harvest list"
          value={activeCardId}
          options={cards.map((card) => ({ value: card.id, label: card.title.replace(" Harvest", "") }))}
          onValueChange={setActiveCardId}
          className="mt-3 mb-2.5"
        />
      </div>

      <div className={GRID_CLASS}>
        {cards.map((card) => (
          <div key={card.id} className={cn("group/list min-w-0", card.id !== activeCardId && "max-md:hidden")}>
            <div className="mb-1.5 hidden items-center justify-between gap-2 md:flex">
              <h2 className={TITLE_CLASS}>{card.title}</h2>
              <button
                type="button"
                onClick={() => openExpandedPanel(card.id)}
                aria-label={`Open ${card.title} in full view`}
                title="Open full view"
                className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground opacity-0 outline-none transition-opacity group-hover/list:opacity-100 hover:bg-muted hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring [@media(hover:none)]:opacity-100"
              >
                <Maximize2 className="size-4" />
              </button>
            </div>
            <HarvestBars
              card={card}
              collapsedCount={COLLAPSED_COUNT}
              emptyState={<EmptyList card={card} onClearFilters={onClearFilters} />}
            />
          </div>
        ))}
      </div>

      {onClearFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="mb-2 min-h-11 cursor-pointer rounded-[10px] bg-muted px-4 text-[0.9375rem] font-medium"
        >
          Clear filters
        </button>
      )}

      <HarvestFullViewDialog
        card={cards.find((card) => card.id === expandedPanelId) ?? null}
        onClose={closeExpandedPanel}
      />
    </section>
  );
}

export function HarvestListsSkeleton() {
  return (
    <section aria-label="Loading harvest rankings" className={SECTION_CLASS}>
      <div className={GRID_CLASS}>
        {SKELETON_TITLES.map((title, index) => (
          <div key={title} className={cn("min-w-0 pb-4", index > 0 && "max-md:hidden")}>
            <h2 className={cn(TITLE_CLASS, "mb-2")}>{title}</h2>
            <HarvestBarsSkeleton />
          </div>
        ))}
      </div>
    </section>
  );
}
