import type { CsvParseResult } from "./csv";
import { DEFAULT_IMPORT_LIMITS, type ImportLimits, type TableModel } from "./types";

function stringifyCell(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  return JSON.stringify(value);
}

export function parseJsonTable(
  input: string,
  limits: ImportLimits = DEFAULT_IMPORT_LIMITS,
): CsvParseResult {
  if (input.length > limits.maxFileBytes) {
    return { ok: false, error: `JSON is larger than ${Math.round(limits.maxFileBytes / 1000)} KB.` };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(input);
  } catch {
    return { ok: false, error: "JSON could not be parsed." };
  }

  let rows: string[][] = [];

  if (Array.isArray(parsed) && parsed.every((row) => Array.isArray(row))) {
    rows = (parsed as unknown[][]).map((row) => row.map(stringifyCell));
  } else if (Array.isArray(parsed) && parsed.every((row) => row && typeof row === "object")) {
    const records = parsed as Array<Record<string, unknown>>;
    const columns = Array.from(new Set(records.flatMap((record) => Object.keys(record))));
    rows = [columns, ...records.map((record) => columns.map((column) => stringifyCell(record[column])))];
  } else if (parsed && typeof parsed === "object" && Array.isArray((parsed as { rows?: unknown }).rows)) {
    const payload = parsed as { columns?: unknown; rows: unknown[] };
    const columns = Array.isArray(payload.columns) ? payload.columns.map(stringifyCell) : null;
    const body = payload.rows.map((row) =>
      Array.isArray(row)
        ? row.map(stringifyCell)
        : row && typeof row === "object"
          ? Object.values(row as Record<string, unknown>).map(stringifyCell)
          : [stringifyCell(row)],
    );
    rows = columns ? [columns, ...body] : body;
  } else {
    return { ok: false, error: "JSON must be an array of rows, an array of objects, or { columns, rows }." };
  }

  if (rows.length === 0) return { ok: false, error: "The JSON table is empty." };
  if (rows.length > limits.maxRows) return { ok: false, error: `JSON has more than ${limits.maxRows} rows.` };
  if ((rows[0]?.length ?? 0) > limits.maxColumns) {
    return { ok: false, error: `JSON has more than ${limits.maxColumns} columns.` };
  }

  const width = rows.reduce((max, row) => Math.max(max, row.length), 0);
  return {
    ok: true,
    rows: rows.map((row) => Array.from({ length: width }, (_, index) => row[index] ?? "")),
    warnings: [],
  };
}

export function exportJson(table: TableModel): string {
  const header = table.hasHeaderRow ? table.rows[0]?.cells.map((cell) => cell.content.text) : null;
  const bodyRows = table.hasHeaderRow ? table.rows.slice(1) : table.rows;

  if (!header) {
    return JSON.stringify(
      bodyRows.map((row) => row.cells.map((cell) => cell.content.text)),
      null,
      2,
    );
  }

  return JSON.stringify(
    bodyRows.map((row) =>
      Object.fromEntries(header.map((key, index) => [key || `column${index + 1}`, row.cells[index]?.content.text ?? ""])),
    ),
    null,
    2,
  );
}
