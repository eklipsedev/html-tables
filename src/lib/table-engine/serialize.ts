import { createDefaultTable } from "./defaults";
import type { TableModel } from "./types";
import { TABLE_MODEL_VERSION } from "./types";
import { isValidClassName } from "./validate";

export type SerializedTable = {
  version: number;
  table: TableModel;
  savedAt: string;
};

export function serializeTable(table: TableModel): string {
  const payload: SerializedTable = {
    version: TABLE_MODEL_VERSION,
    table,
    savedAt: new Date().toISOString(),
  };
  return JSON.stringify(payload);
}

export function restoreTable(raw: string | null | undefined): TableModel | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SerializedTable> & Partial<TableModel>;
    const table = (parsed.table ?? parsed) as TableModel;
    if (!table || table.version !== TABLE_MODEL_VERSION) return null;
    if (!Array.isArray(table.rows) || !Array.isArray(table.columns)) return null;
    if (!isValidClassName(table.className)) return null;
    if (table.rows.some((row) => row.cells.length !== table.columns.length)) return null;
    const sourceKind = table.sourceKind;
    return {
      ...table,
      sourceKind:
        sourceKind === "sample" ||
        sourceKind === "blank" ||
        sourceKind === "user" ||
        sourceKind === "restored" ||
        sourceKind === "imported" ||
        sourceKind === "example"
          ? sourceKind
          : "restored",
    };
  } catch {
    return null;
  }
}

export function restoreOrDefault(raw: string | null | undefined): TableModel {
  return restoreTable(raw) ?? createDefaultTable();
}
