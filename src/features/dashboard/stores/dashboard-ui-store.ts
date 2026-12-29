"use client";

import { create } from "zustand";

type DashboardUiState = {
  expandedPanelId: string | null;
  openExpandedPanel: (id: string) => void;
  closeExpandedPanel: () => void;
};

export const useDashboardUiStore = create<DashboardUiState>()((set) => ({
  expandedPanelId: null,
  openExpandedPanel: (id) => set({ expandedPanelId: id }),
  closeExpandedPanel: () => set({ expandedPanelId: null }),
}));
