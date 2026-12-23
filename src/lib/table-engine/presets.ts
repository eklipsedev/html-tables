import { cloneTable, DEFAULT_STYLES } from "./defaults";
import type { TableModel, TableStyles } from "./types";

export type StylePresetId = "minimal" | "classic" | "striped" | "bordered" | "dark-header" | "modern";

export const STYLE_PRESETS: Record<StylePresetId, { label: string; styles: Partial<TableStyles> }> = {
  minimal: {
    label: "Minimal",
    styles: {
      ...DEFAULT_STYLES,
      headerBackground: "#f4f4f5",
      headerTextColor: "#18181b",
      bodyBackground: "#ffffff",
      bodyTextColor: "#18181b",
      borderColor: "#d4d4d8",
      borderWidth: { value: 0, unit: "px" },
      borderStyle: "none",
      stripedRows: false,
      paddingX: { value: 10, unit: "px" },
      paddingY: { value: 8, unit: "px" },
    },
  },
  classic: {
    label: "Classic",
    styles: {
      ...DEFAULT_STYLES,
    },
  },
  striped: {
    label: "Striped",
    styles: {
      ...DEFAULT_STYLES,
      stripedRows: true,
      stripeBackground: "#f4f4f5",
      stripeTextColor: "#18181b",
    },
  },
  bordered: {
    label: "Bordered",
    styles: {
      ...DEFAULT_STYLES,
      borderWidth: { value: 1, unit: "px" },
      borderStyle: "solid",
      borderColor: "#18181b",
      headerBackground: "#ffffff",
    },
  },
  "dark-header": {
    label: "Dark header",
    styles: {
      ...DEFAULT_STYLES,
      headerBackground: "#18181b",
      headerTextColor: "#ffffff",
      stripedRows: true,
      stripeBackground: "#f8f9fa",
    },
  },
  modern: {
    label: "Modern",
    styles: {
      ...DEFAULT_STYLES,
      headerBackground: "#f4f4f5",
      headerTextColor: "#18181b",
      bodyBackground: "#ffffff",
      bodyTextColor: "#18181b",
      borderColor: "#e4e4e7",
      borderWidth: { value: 1, unit: "px" },
      borderStyle: "solid",
      stripedRows: false,
      paddingX: { value: 14, unit: "px" },
      paddingY: { value: 10, unit: "px" },
      borderRadius: { value: 8, unit: "px" },
      borderCollapse: "separate",
      borderSpacing: { value: 0, unit: "px" },
    },
  },
};

export function applyPreset(table: TableModel, preset: StylePresetId): TableModel {
  const next = cloneTable(table);
  next.styles = { ...next.styles, ...STYLE_PRESETS[preset].styles };
  return next;
}
