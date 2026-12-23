import { cloneTable } from "./defaults";
import type { TableModel } from "./types";

export type HistoryState = {
  past: TableModel[];
  present: TableModel;
  future: TableModel[];
};

const LIMIT = 100;

export function createHistory(present: TableModel): HistoryState {
  return { past: [], present: cloneTable(present), future: [] };
}

export function pushHistory(history: HistoryState, next: TableModel): HistoryState {
  return {
    past: [...history.past, cloneTable(history.present)].slice(-LIMIT),
    present: cloneTable(next),
    future: [],
  };
}

export function undoHistory(history: HistoryState): HistoryState {
  const previous = history.past[history.past.length - 1];
  if (!previous) return history;
  return {
    past: history.past.slice(0, -1),
    present: cloneTable(previous),
    future: [cloneTable(history.present), ...history.future],
  };
}

export function redoHistory(history: HistoryState): HistoryState {
  const next = history.future[0];
  if (!next) return history;
  return {
    past: [...history.past, cloneTable(history.present)],
    present: cloneTable(next),
    future: history.future.slice(1),
  };
}
