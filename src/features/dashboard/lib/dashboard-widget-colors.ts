const DASHBOARD_WIDGET_PALETTE = [
  "#ef4444",
  "#f97316",
  "#f5b800",
  "#84cc16",
  "#33c520",
  "#22c55e",
  "#18b6a8",
  "#0ea5e9",
  "#3b82f6",
  "#6366f1",
  "#a855f7",
  "#ea3ee1",
  "#ec4899",
] as const;

const HARVEST_BAR_PALETTE = [
  "#f35454",
  "#fb7f1f",
  "#f5bb0a",
  "#8fd01f",
  "#3ecb2b",
  "#2bc466",
  "#22b8ac",
  "#19a9ea",
  "#4a8ef8",
  "#838cf9",
  "#b572f9",
  "#e95be3",
  "#f0609f",
] as const;

function paletteIndexForLabel(label: string): number {
  let hash = 0;
  for (let index = 0; index < label.length; index++) {
    hash = (hash * 31 + label.charCodeAt(index)) | 0;
  }
  return Math.abs(hash) % DASHBOARD_WIDGET_PALETTE.length;
}

export function colorForDashboardLabel(label: string): string {
  return DASHBOARD_WIDGET_PALETTE[paletteIndexForLabel(label)];
}

export function harvestBarColorForLabel(label: string): string {
  return HARVEST_BAR_PALETTE[paletteIndexForLabel(label)];
}
