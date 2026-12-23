import Papa from "papaparse";
import { parseClipboardText } from "./clipboard";
import { parseJsonTable } from "./json";
import { parseMarkdownTable } from "./markdown";
import { cloneTable, createColumn, createDefaultTable, createRow } from "./defaults";
import type { TableModel } from "./types";
import { DEFAULT_IMPORT_LIMITS, type ImportLimits } from "./types";

export type CsvParseResult =
  | { ok: true; rows: string[][]; warnings: string[] }
  | { ok: false; error: string };

function normalizeGrid(rows: string[][]): string[][] {
  const width = rows.reduce((max, row) => Math.max(max, row.length), 0);
  return rows.map((row) => Array.from({ length: width }, (_, index) => row[index] ?? ""));
}

export function parseCsv(
  input: string,
  limits: ImportLimits = DEFAULT_IMPORT_LIMITS,
): CsvParseResult {
  const csv = input.replace(/^\uFEFF/, "");
  if (csv.length > limits.maxFileBytes) {
    return { ok: false, error: `CSV is larger than ${Math.round(limits.maxFileBytes / 1000)} KB.` };
  }

  const parsed = Papa.parse<string[]>(csv, {
    skipEmptyLines: false,
    quoteChar: '"',
    escapeChar: '"',
  });

  if (parsed.errors.length > 0 && parsed.data.length === 0) {
    return { ok: false, error: parsed.errors[0]?.message ?? "Could not parse CSV." };
  }

  const rows = normalizeGrid(
    parsed.data
      .filter((row) => Array.isArray(row))
      .map((row) => row.map((cell) => (cell == null ? "" : String(cell)))),
  ).filter((row, index, all) => !(row.every((cell) => cell === "") && index === all.length - 1));

  if (rows.length === 0) {
    return { ok: false, error: "The CSV file is empty." };
  }

  if (rows.length > limits.maxRows) {
    return { ok: false, error: `CSV has more than ${limits.maxRows} rows.` };
  }

  if ((rows[0]?.length ?? 0) > limits.maxColumns) {
    return { ok: false, error: `CSV has more than ${limits.maxColumns} columns.` };
  }

  return {
    ok: true,
    rows,
    warnings: parsed.errors.map((error) => error.message),
  };
}

export function parseImportedText(
  input: string,
  limits: ImportLimits = DEFAULT_IMPORT_LIMITS,
): CsvParseResult {
  const text = input.replace(/^\uFEFF/, "");
  if (text.length > limits.maxFileBytes) {
    return { ok: false, error: `Imported data is larger than ${Math.round(limits.maxFileBytes / 1000)} KB.` };
  }

  const trimmed = text.trim();
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    return parseJsonTable(trimmed, limits);
  }
  if (trimmed.includes("|") && trimmed.includes("\n")) {
    return parseMarkdownTable(trimmed);
  }
  if (text.includes("\t")) {
    const parsed = parseClipboardText(text, limits);
    if (parsed.kind === "too-large") return { ok: false, error: parsed.error };
    if (parsed.kind !== "grid" || parsed.cells.length === 0) {
      return { ok: false, error: "Could not parse the pasted spreadsheet data." };
    }
    return { ok: true, rows: parsed.cells, warnings: [] };
  }

  return parseCsv(text, limits);
}

export function tableFromGrid(
  grid: string[][],
  options: { firstRowIsHeader: boolean; caption?: string },
): TableModel {
  const table = createDefaultTable();
  const width = Math.max(1, grid[0]?.length ?? 1);
  table.columns = Array.from({ length: width }, () => createColumn());

  const header = options.firstRowIsHeader;
  const body = header ? grid.slice(1) : grid;
  const rows = [];

  if (header) {
    rows.push(createRow(width, "header", grid[0] ?? []));
  }

  const bodyRows = body.length > 0 ? body : [Array.from({ length: width }, () => "")];
  for (const values of bodyRows) {
    rows.push(createRow(width, "body", values));
  }

  table.rows = rows;
  table.hasHeaderRow = header;
  table.hasFooter = false;
  table.hasHeaderColumn = false;
  table.sourceKind = "imported";
  if (options.caption !== undefined) table.caption = options.caption;
  return table;
}

function csvEscapeNeeded(value: string): boolean {
  return /[",\n\r]/.test(value);
}

export function protectSpreadsheetValue(value: string): string {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

export function exportCsv(table: TableModel): string {
  const rows = table.rows.map((row) =>
    row.cells.map((cell) => {
      const value = protectSpreadsheetValue(cell.content.text);
      return csvEscapeNeeded(value) ? `"${value.replace(/"/g, '""')}"` : value;
    }),
  );
  return rows.map((row) => row.join(",")).join("\r\n");
}

export function applyGridToTable(
  table: TableModel,
  grid: string[][],
  options: { firstRowIsHeader: boolean; caption?: string },
): TableModel {
  const next = tableFromGrid(grid, options);
  const current = cloneTable(table);
  next.styles = current.styles;
  next.export = current.export;
  next.className = table.className;
  next.sourceKind = "imported";
  if (options.caption === undefined) next.caption = table.caption;
  return next;
}
