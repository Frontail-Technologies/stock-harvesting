import { MousePointer2, Ruler, Slash, Square, StickyNote } from "lucide-react";
import { createToolbarGroups } from "../../tools/chart-tool-config";
import type { ToolIcon, ToolMenuItem } from "../../tools/chart-tool-types";
import { isCursorTool } from "../../tools/cursor-tool-config";
import { freehandDrawingTools, twoPointDrawingTools } from "../../tools/drawing-tool-config";
import type { DrawingToolId } from "../../types";

export type MobileDrawTab = {
  id: string;
  label: string;
  sheetTitle: string;
  icon: ToolIcon;
  defaultTool: DrawingToolId;
  sections: Array<{ label: string; items: ToolMenuItem[] }>;
};

const TAB_META: Record<string, Pick<MobileDrawTab, "label" | "sheetTitle" | "icon" | "defaultTool">> = {
  select: { label: "Select", sheetTitle: "Select", icon: MousePointer2, defaultTool: "cursor-cross" },
  lines: { label: "Line", sheetTitle: "Lines", icon: Slash, defaultTool: "trendline" },
  ruler: { label: "Measure", sheetTitle: "Measure", icon: Ruler, defaultTool: "measure" },
  shapes: { label: "Box", sheetTitle: "Shapes and freehand", icon: Square, defaultTool: "rectangle" },
  text: { label: "Note", sheetTitle: "Text, notes and markers", icon: StickyNote, defaultTool: "note" },
};

export const MOBILE_DRAW_TABS: MobileDrawTab[] = createToolbarGroups({
  crosshairActive: false,
  magnetActive: false,
  hasSelectedDrawing: false,
  hasDrawings: false,
})
  .filter((group) => group.id in TAB_META)
  .map((group) => ({
    id: group.id,
    ...TAB_META[group.id],
    sections: group.sections
      .map((section) => ({
        label: section.label,
        items: section.items.filter((item): item is ToolMenuItem => item.kind === "tool"),
      }))
      .filter((section) => section.items.length > 0),
  }));

export function findDrawTab(tool: DrawingToolId): MobileDrawTab {
  return (
    MOBILE_DRAW_TABS.find((tab) =>
      tab.sections.some((section) => section.items.some((item) => item.id === tool)),
    ) ?? MOBILE_DRAW_TABS[0]
  );
}

export function describeDrawTool(tool: DrawingToolId): string {
  if (isCursorTool(tool)) return "Tap a drawing to change it";
  if (tool === "measure") return "Drag across the chart to measure";
  const label = findDrawTab(tool)
    .sections.flatMap((section) => section.items)
    .find((item) => item.id === tool)
    ?.label.toLowerCase();
  const gesture =
    twoPointDrawingTools.has(tool) || freehandDrawingTools.has(tool) ? "Drag across" : "Tap";
  return `${gesture} the chart to add: ${label}`;
}
