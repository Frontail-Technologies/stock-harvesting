"use client";

import { Eye, EyeOff, Redo2, Undo2, type LucideIcon } from "lucide-react";
import { isCursorTool } from "../../tools/cursor-tool-config";
import type { DrawingController } from "../../types";
import { describeDrawTool } from "./draw-tools";

function HeaderButton({
  icon: Icon,
  label,
  disabled,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-11 items-center justify-center rounded-[10px] outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-35"
    >
      <Icon className="size-5" />
    </button>
  );
}

function describeState(drawing: DrawingController): string {
  if (drawing.allDrawingsHidden) return "Drawings are hidden";
  const selected = drawing.drawings.find((item) => item.id === drawing.selectedDrawingId);
  if (selected?.locked) return "This drawing is locked";
  if (selected) return "Drag it to move, or drag its ends";
  if (drawing.measurement && isCursorTool(drawing.activeTool)) return "Drag its ends to change it";
  return describeDrawTool(drawing.activeTool);
}

export function MobileDrawHeader({
  drawing,
  symbol,
  onDone,
}: {
  drawing: DrawingController;
  symbol: string;
  onDone: () => void;
}) {
  return (
    <div
      onPointerDown={(event) => event.stopPropagation()}
      className="bg-(--scanner-chart-bg) px-2 pt-[calc(0.5rem+env(safe-area-inset-top))] pb-2 text-foreground"
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="flex">
          <HeaderButton icon={Undo2} label="Undo" disabled={!drawing.canUndo} onClick={drawing.undo} />
          <HeaderButton icon={Redo2} label="Redo" disabled={!drawing.canRedo} onClick={drawing.redo} />
          <HeaderButton
            icon={drawing.allDrawingsHidden ? EyeOff : Eye}
            label={drawing.allDrawingsHidden ? "Show drawings" : "Hide drawings"}
            disabled={drawing.drawings.length === 0}
            onClick={drawing.toggleAllDrawingsVisibility}
          />
        </div>
        <span className="max-w-28 truncate text-[1.0625rem] font-semibold">{symbol}</span>
        <button
          type="button"
          onClick={onDone}
          className="mr-2 h-11 justify-self-end rounded-[10px] bg-primary px-4.5 text-[0.9375rem] font-semibold text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Done
        </button>
      </div>
      <p aria-live="polite" className="mt-1.5 truncate px-2 text-center text-[0.9375rem]">
        {describeState(drawing)}
      </p>
    </div>
  );
}
