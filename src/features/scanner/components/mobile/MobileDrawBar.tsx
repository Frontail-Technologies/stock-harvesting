"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { isCursorTool } from "../../tools/cursor-tool-config";
import {
  drawingColorPalette,
  resolveDrawingStyle,
} from "../../tools/drawing-style-config";
import type { DrawingController, DrawingStyle, DrawingToolId } from "../../types";
import { findDrawTab, MOBILE_DRAW_TABS } from "./draw-tools";
import { MobileSheet } from "./MobileSheet";

const QUICK_COLORS = [
  { value: "#facc15", label: "Yellow" },
  { value: "#2563eb", label: "Blue" },
  { value: "#ef4444", label: "Red" },
  { value: "#7c3aed", label: "Purple" },
];
const TEXT_SIZE_RANGE = { min: 10, max: 48 };
const STROKE_WIDTH_RANGE = { min: 1, max: 12 };

function ActionButton({
  children,
  danger,
  pressed,
  disabled,
  onClick,
}: {
  children: ReactNode;
  danger?: boolean;
  pressed?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "h-11 shrink-0 rounded-[10px] bg-muted px-2.5 text-sm font-medium whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40",
        danger && "text-danger",
        pressed && "bg-foreground text-background",
      )}
    >
      {children}
    </button>
  );
}

function StyleSheetBody({
  style,
  isText,
  onChange,
}: {
  style: DrawingStyle;
  isText: boolean;
  onChange: (style: Partial<DrawingStyle>) => void;
}) {
  const range = isText ? TEXT_SIZE_RANGE : STROKE_WIDTH_RANGE;
  const size = isText ? style.fontSize : style.strokeWidth;
  return (
    <div className="flex flex-col gap-5 pt-1">
      <div className="grid grid-cols-10 gap-x-1 gap-y-2">
        {drawingColorPalette.flat().map((color, index) => (
          <button
            key={`${color}-${index}`}
            type="button"
            aria-label={`Set colour ${color}`}
            aria-pressed={style.strokeColor.toLowerCase() === color.toLowerCase()}
            onClick={() => onChange({ strokeColor: color, fillColor: color })}
            className="aspect-square rounded-lg border border-border aria-pressed:ring-2 aria-pressed:ring-foreground aria-pressed:ring-offset-2 aria-pressed:ring-offset-card"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      <label className="flex flex-col gap-2 text-sm font-medium">
        <span className="flex justify-between">
          {isText ? "Text size" : "Line thickness"}
          <span className="tabular-nums">{size}px</span>
        </span>
        <input
          type="range"
          min={range.min}
          max={range.max}
          value={size}
          onChange={(event) =>
            onChange(isText ? { fontSize: Number(event.target.value) } : { strokeWidth: Number(event.target.value) })
          }
          className="h-8 w-full accent-primary"
        />
      </label>
      {!isText && (
        <label className="flex flex-col gap-2 text-sm font-medium">
          <span className="flex justify-between">
            Fill strength
            <span className="tabular-nums">{Math.round(style.fillOpacity * 100)}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(style.fillOpacity * 100)}
            onChange={(event) => onChange({ fillOpacity: Number(event.target.value) / 100 })}
            className="h-8 w-full accent-primary"
          />
        </label>
      )}
    </div>
  );
}

export function MobileDrawBar({ drawing }: { drawing: DrawingController }) {
  const [openTabId, setOpenTabId] = useState<string | null>(null);
  const [styleOpen, setStyleOpen] = useState(false);
  const [lastTools, setLastTools] = useState<Record<string, DrawingToolId>>({});

  const activeTab = findDrawTab(drawing.activeTool);
  const openTab = MOBILE_DRAW_TABS.find((tab) => tab.id === openTabId) ?? null;
  const selected = drawing.drawings.find((item) => item.id === drawing.selectedDrawingId) ?? null;
  const measurement = isCursorTool(drawing.activeTool) ? drawing.measurement : null;
  const style = selected ? resolveDrawingStyle(selected) : (measurement?.style ?? null);
  const count = drawing.drawings.length;

  const changeStyle = (next: Partial<DrawingStyle>) => {
    if (selected) {
      drawing.beginEdit();
      drawing.updateDrawing(selected.id, (item) => ({
        ...item,
        style: { ...resolveDrawingStyle(item), ...next },
      }));
      return;
    }
    drawing.setMeasurement((current) =>
      current ? { ...current, style: { ...current.style, ...next } } : current,
    );
  };

  const pickTool = (tabId: string, tool: DrawingToolId) => {
    drawing.selectDrawing(null);
    drawing.setActiveTool(tool);
    setLastTools((current) => ({ ...current, [tabId]: tool }));
    setOpenTabId(null);
  };

  return (
    <div
      onPointerDown={(event) => event.stopPropagation()}
      className="bg-(--scanner-chart-bg) text-foreground"
    >
      <div className="flex h-15 items-center justify-between gap-2 px-3">
        {style ? (
          <>
            <div role="group" aria-label="Colour" className="flex items-center">
              {QUICK_COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  aria-label={color.label}
                  aria-pressed={style.strokeColor.toLowerCase() === color.value}
                  onClick={() => changeStyle({ strokeColor: color.value, fillColor: color.value })}
                  className="group flex h-11 w-7.5 items-center justify-center outline-none max-[379px]:last:hidden"
                >
                  <span
                    className="size-5.5 rounded-full group-focus-visible:ring-2 group-focus-visible:ring-ring group-aria-pressed:ring-2 group-aria-pressed:ring-foreground group-aria-pressed:ring-offset-2 group-aria-pressed:ring-offset-(--scanner-chart-bg)"
                    style={{ backgroundColor: color.value }}
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-1.5">
              <ActionButton onClick={() => setStyleOpen(true)}>Style</ActionButton>
              {selected ? (
                <>
                  <ActionButton pressed={selected.locked} onClick={drawing.toggleSelectedLock}>
                    {selected.locked ? "Unlock" : "Lock"}
                  </ActionButton>
                  <ActionButton danger disabled={selected.locked} onClick={drawing.deleteSelected}>
                    Delete
                  </ActionButton>
                </>
              ) : (
                <ActionButton danger onClick={() => drawing.setMeasurement(null)}>
                  Remove
                </ActionButton>
              )}
            </div>
          </>
        ) : (
          <>
            <span className="min-w-0 truncate text-sm text-muted-foreground">
              {count === 0 ? "No drawings" : count === 1 ? "1 drawing" : `${count} drawings`}
            </span>
            <div className="flex gap-1.5">
              <ActionButton pressed={drawing.magnetActive} onClick={drawing.toggleMagnet}>
                Snap
              </ActionButton>
              {count > 0 && (
                <>
                  <ActionButton onClick={drawing.toggleAllLocked}>
                    {drawing.allDrawingsLocked ? "Unlock all" : "Lock all"}
                  </ActionButton>
                  <ActionButton danger onClick={drawing.clearDrawings}>
                    Delete all
                  </ActionButton>
                </>
              )}
            </div>
          </>
        )}
      </div>

      <div
        role="toolbar"
        aria-label="Drawing tools"
        className="grid grid-cols-5 border-t border-border bg-card pb-[env(safe-area-inset-bottom)]"
      >
        {MOBILE_DRAW_TABS.map((tab) => {
          const active = tab.id === activeTab.id;
          const tool = lastTools[tab.id] ?? tab.defaultTool;
          const items = tab.sections.flatMap((section) => section.items);
          const ToolIconComponent = tab.id === "select" ? tab.icon : (items.find((item) => item.id === tool)?.icon ?? tab.icon);
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                if (active && tab.id !== "select") setOpenTabId(tab.id);
                else pickTool(tab.id, tool);
              }}
              className={cn(
                "flex h-18 min-w-0 flex-col items-center justify-center gap-1 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                active && "font-semibold",
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-13 items-center justify-center rounded-full",
                  active && "bg-primary text-primary-foreground",
                )}
              >
                <ToolIconComponent className="size-5" />
              </span>
              {tab.label}
            </button>
          );
        })}
      </div>

      <MobileSheet
        title={openTab?.sheetTitle ?? "Drawing tools"}
        open={openTab !== null}
        onOpenChange={(open) => !open && setOpenTabId(null)}
      >
        {openTab?.sections.map((section) => (
          <div key={section.label} className="pb-3">
            <h3 className="pb-1.5 text-sm font-medium text-muted-foreground">{section.label}</h3>
            <div className="grid grid-cols-2 gap-1.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={item.id === drawing.activeTool}
                    onClick={() => pickTool(openTab.id, item.id)}
                    className="flex min-h-12 items-center gap-2.5 rounded-[10px] bg-muted px-3 text-left font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground aria-pressed:text-background"
                  >
                    <Icon className="size-4.5 shrink-0" />
                    <span className="min-w-0 leading-tight">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </MobileSheet>

      <MobileSheet title="Drawing style" open={styleOpen && style !== null} onOpenChange={setStyleOpen}>
        {style && (
          <StyleSheetBody
            style={style}
            isText={Boolean(selected && "text" in selected)}
            onChange={changeStyle}
          />
        )}
        {selected && (
          <button
            type="button"
            onClick={() => {
              drawing.toggleSelectedHidden();
              drawing.selectDrawing(null);
              setStyleOpen(false);
            }}
            className="mt-4 h-11 w-full rounded-[10px] bg-muted font-medium"
          >
            Hide this drawing
          </button>
        )}
      </MobileSheet>
    </div>
  );
}
