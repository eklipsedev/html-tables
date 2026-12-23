"use client";

import { create } from "zustand";
import {
  addColumn,
  addRow,
  applyGridToTable,
  applyPreset,
  clearCell,
  clearTableData,
  createDefaultTable,
  createSampleTable,
  createHistory,
  duplicateColumn,
  duplicateRow,
  insertColumn,
  insertRow,
  pasteGrid,
  shouldReplacePristineDemonstration,
  pushHistory,
  resizeTable,
  redoHistory,
  removeColumn,
  removeRow,
  resetStyles,
  setCaption,
  setCellContent,
  setClassName,
  setFooter,
  setHeaderColumn,
  setHeaderRow,
  toggleMark,
  undoHistory,
  updateExport,
  updateStyles,
  type CellContent,
  type HistoryState,
  type InlineMark,
  type StylePresetId,
  type TableModel,
} from "@/lib/table-engine";

export type SaveStatus = "idle" | "saving" | "saved" | "unavailable" | "disabled";
export type MobileMode = "edit" | "style" | "preview" | "code";
export type Selection = { rowIndex: number; columnIndex: number } | null;

type GeneratorState = {
  history: HistoryState;
  table: TableModel;
  selection: Selection;
  editing: boolean;
  saveStatus: SaveStatus;
  persistEnabled: boolean;
  lastSavedAt: string | null;
  hydrated: boolean;
  mobileMode: MobileMode;
  settingsCollapsed: boolean;
  codeCollapsed: boolean;
  previewMode: boolean;
  importOpen: boolean;
  pendingExample: TableModel | null;
  focusMode: boolean;
  focusScrollY: number;
  codeFullscreen: boolean;
  copiedFormat: string | null;
  hydrate: (table: TableModel | null, persistEnabled: boolean, storageAvailable: boolean) => void;
  commit: (table: TableModel, options?: { preserveSource?: boolean }) => void;
  undo: () => void;
  redo: () => void;
  setSelection: (selection: Selection) => void;
  setEditing: (editing: boolean) => void;
  setMobileMode: (mode: MobileMode) => void;
  setSettingsCollapsed: (collapsed: boolean) => void;
  setCodeCollapsed: (collapsed: boolean) => void;
  setPreviewMode: (previewMode: boolean) => void;
  setImportOpen: (open: boolean) => void;
  setSaveStatus: (status: SaveStatus, lastSavedAt?: string | null) => void;
  setPersistEnabled: (enabled: boolean) => void;
  setPendingExample: (table: TableModel | null) => void;
  setFocusMode: (enabled: boolean) => void;
  setCodeFullscreen: (open: boolean) => void;
  setCopiedFormat: (format: string | null) => void;
  newTable: () => void;
  resetAll: () => void;
  updateCaption: (caption: string) => void;
  updateClassName: (className: string) => void;
  updateCell: (rowIndex: number, columnIndex: number, content: Partial<CellContent>) => void;
  toggleCellMark: (mark: InlineMark) => void;
  addTableRow: () => void;
  addTableColumn: () => void;
  removeSelectedRow: () => void;
  removeSelectedColumn: () => void;
  insertSelectedRow: (position: "before" | "after") => void;
  insertSelectedColumn: (position: "before" | "after") => void;
  duplicateSelectedRow: () => void;
  duplicateSelectedColumn: () => void;
  clearSelectedCell: () => void;
  clearData: () => void;
  resetTableStyles: () => void;
  pasteAtSelection: (grid: string[][]) => void;
  importGrid: (grid: string[][], firstRowIsHeader: boolean, caption?: string) => void;
  applyStylePreset: (preset: StylePresetId) => void;
  patchStyles: (patch: Partial<TableModel["styles"]>) => void;
  patchExport: (patch: Partial<TableModel["export"]>) => void;
  setHasHeaderRow: (enabled: boolean) => void;
  setHasHeaderColumn: (enabled: boolean) => void;
  setHasFooter: (enabled: boolean) => void;
  resize: (columns: number, rows: number) => void;
  loadTable: (table: TableModel) => void;
};

function withTable(history: HistoryState, table: TableModel, preserveSource = false) {
  const nextTable =
    preserveSource || (table.sourceKind !== "sample" && table.sourceKind !== "blank")
      ? table
      : { ...table, sourceKind: "user" as const };
  const next = pushHistory(history, nextTable);
  return { history: next, table: next.present };
}

export const useGeneratorStore = create<GeneratorState>((set, get) => ({
  history: createHistory(createDefaultTable()),
  table: createDefaultTable(),
  selection: { rowIndex: 0, columnIndex: 0 },
  editing: false,
  saveStatus: "idle",
  persistEnabled: true,
  lastSavedAt: null,
  hydrated: false,
  mobileMode: "edit",
  settingsCollapsed: false,
  codeCollapsed: false,
  previewMode: false,
  importOpen: false,
  pendingExample: null,
  focusMode: false,
  focusScrollY: 0,
  codeFullscreen: false,
  copiedFormat: null,
  hydrate: (table, persistEnabled, storageAvailable) => {
    const initial = table ?? createSampleTable();
    const history = createHistory(initial);
    set({
      history,
      table: history.present,
      persistEnabled,
      hydrated: true,
      saveStatus: !storageAvailable ? "unavailable" : persistEnabled ? "saved" : "disabled",
    });
  },
  commit: (table, options) => set((state) => withTable(state.history, table, options?.preserveSource)),
  undo: () =>
    set((state) => {
      const history = undoHistory(state.history);
      return { history, table: history.present, editing: false };
    }),
  redo: () =>
    set((state) => {
      const history = redoHistory(state.history);
      return { history, table: history.present, editing: false };
    }),
  setSelection: (selection) => set({ selection }),
  setEditing: (editing) => set({ editing }),
  setMobileMode: (mobileMode) =>
    set({
      mobileMode,
      previewMode: mobileMode === "preview" ? true : mobileMode === "edit" ? false : get().previewMode,
      editing: mobileMode === "preview" ? false : get().editing,
    }),
  setSettingsCollapsed: (settingsCollapsed) => set({ settingsCollapsed }),
  setCodeCollapsed: (codeCollapsed) => set({ codeCollapsed }),
  setPreviewMode: (previewMode) => {
    const current = get().mobileMode;
    set({
      previewMode,
      editing: previewMode ? false : get().editing,
      mobileMode: previewMode ? (current === "edit" ? "preview" : current) : current === "preview" ? "edit" : current,
    });
  },
  setImportOpen: (importOpen) => set({ importOpen }),
  setSaveStatus: (saveStatus, lastSavedAt) =>
    set((state) => ({ saveStatus, lastSavedAt: lastSavedAt === undefined ? state.lastSavedAt : lastSavedAt })),
  setPersistEnabled: (persistEnabled) => set({ persistEnabled, saveStatus: persistEnabled ? "idle" : "disabled" }),
  setPendingExample: (pendingExample) => set({ pendingExample }),
  setFocusMode: (enabled) => {
    if (typeof document !== "undefined") {
      if (enabled) {
        document.documentElement.dataset.focusMode = "true";
      } else {
        delete document.documentElement.dataset.focusMode;
        window.scrollTo({ top: get().focusScrollY, behavior: "auto" });
      }
    }
    set({
      focusMode: enabled,
      focusScrollY: enabled && typeof window !== "undefined" ? window.scrollY : get().focusScrollY,
    });
  },
  setCodeFullscreen: (codeFullscreen) => set({ codeFullscreen }),
  setCopiedFormat: (copiedFormat) => set({ copiedFormat }),
  newTable: () => get().commit(createDefaultTable(), { preserveSource: true }),
  resetAll: () => get().commit(createDefaultTable(), { preserveSource: true }),
  updateCaption: (caption) => get().commit(setCaption(get().table, caption)),
  updateClassName: (className) => get().commit(setClassName(get().table, className)),
  updateCell: (rowIndex, columnIndex, content) => {
    const row = get().table.rows[rowIndex];
    const cell = row?.cells[columnIndex];
    if (!row || !cell) return;
    get().commit(setCellContent(get().table, row.id, cell.id, content));
  },
  toggleCellMark: (mark) => {
    const selection = get().selection;
    if (!selection) return;
    const row = get().table.rows[selection.rowIndex];
    const cell = row?.cells[selection.columnIndex];
    if (!row || !cell) return;
    get().commit(toggleMark(get().table, row.id, cell.id, mark));
  },
  addTableRow: () => get().commit(addRow(get().table)),
  addTableColumn: () => get().commit(addColumn(get().table)),
  removeSelectedRow: () => {
    const selection = get().selection;
    const row = selection ? get().table.rows[selection.rowIndex] : null;
    if (!row) return;
    get().commit(removeRow(get().table, row.id));
  },
  removeSelectedColumn: () => {
    const selection = get().selection;
    const column = selection ? get().table.columns[selection.columnIndex] : null;
    if (!column) return;
    get().commit(removeColumn(get().table, column.id));
  },
  insertSelectedRow: (position) => {
    const selection = get().selection;
    const row = selection ? get().table.rows[selection.rowIndex] : null;
    if (!row) return;
    get().commit(insertRow(get().table, row.id, position));
  },
  insertSelectedColumn: (position) => {
    const selection = get().selection;
    const column = selection ? get().table.columns[selection.columnIndex] : null;
    if (!column) return;
    get().commit(insertColumn(get().table, column.id, position));
  },
  duplicateSelectedRow: () => {
    const selection = get().selection;
    const row = selection ? get().table.rows[selection.rowIndex] : null;
    if (!row) return;
    get().commit(duplicateRow(get().table, row.id));
  },
  duplicateSelectedColumn: () => {
    const selection = get().selection;
    const column = selection ? get().table.columns[selection.columnIndex] : null;
    if (!column) return;
    get().commit(duplicateColumn(get().table, column.id));
  },
  clearSelectedCell: () => {
    const selection = get().selection;
    if (!selection) return;
    const row = get().table.rows[selection.rowIndex];
    const cell = row?.cells[selection.columnIndex];
    if (!row || !cell) return;
    get().commit(clearCell(get().table, row.id, cell.id));
  },
  clearData: () => get().commit(clearTableData(get().table)),
  resetTableStyles: () => get().commit(resetStyles(get().table)),
  pasteAtSelection: (grid) => {
    const selection = get().selection ?? { rowIndex: 0, columnIndex: 0 };
    const current = get().table;
    if (shouldReplacePristineDemonstration(current, selection.rowIndex, selection.columnIndex, grid)) {
      get().commit(applyGridToTable(current, grid, { firstRowIsHeader: true, caption: "" }), {
        preserveSource: true,
      });
      return;
    }
    get().commit(pasteGrid(current, selection.rowIndex, selection.columnIndex, grid));
  },
  importGrid: (grid, firstRowIsHeader, caption) => {
    get().commit(applyGridToTable(get().table, grid, { firstRowIsHeader, caption }), { preserveSource: true });
  },
  applyStylePreset: (preset) => get().commit(applyPreset(get().table, preset)),
  patchStyles: (patch) => get().commit(updateStyles(get().table, patch)),
  patchExport: (patch) => get().commit(updateExport(get().table, patch)),
  setHasHeaderRow: (enabled) => get().commit(setHeaderRow(get().table, enabled)),
  setHasHeaderColumn: (enabled) => get().commit(setHeaderColumn(get().table, enabled)),
  setHasFooter: (enabled) => get().commit(setFooter(get().table, enabled)),
  resize: (columns, rows) => get().commit(resizeTable(get().table, columns, rows)),
  loadTable: (table) => get().commit({ ...table, sourceKind: "example" }, { preserveSource: true }),
}));
