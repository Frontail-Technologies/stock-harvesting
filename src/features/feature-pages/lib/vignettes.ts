import type { LucideIcon } from "lucide-react";

export type VignetteTone = "up" | "down" | "gold" | "muted";

export type VignetteRow = {
  symbol: string;
  name?: string;
  value?: string;
  tone?: VignetteTone;
  tag?: string;
  bar?: number;
};

export type Vignette =
  | { type: "list"; title: string; badge?: string; rows: VignetteRow[] }
  | {
      type: "chart";
      symbol?: string;
      change?: string;
      tabs?: string[];
      activeTab?: string;
      bands?: boolean;
      level?: string;
      drawing?: boolean;
      tool?: "camera" | "share" | "bell";
      toast?: string;
    }
  | { type: "bars"; title: string; subtitle: string }
  | {
      type: "notes";
      items: Array<{ icon: LucideIcon; title: string; detail: string }>;
    }
  | { type: "share"; targets?: boolean }
  | {
      type: "search";
      query: string;
      results: Array<{ label: string; detail: string; kind: string }>;
    };
