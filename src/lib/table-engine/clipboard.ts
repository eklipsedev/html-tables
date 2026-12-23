import { DEFAULT_IMPORT_LIMITS, type ImportLimits } from "./types";

export type ClipboardParseResult =
  | { kind: "cell"; text: string }
  | { kind: "grid"; cells: string[][] }
  | { kind: "empty" }
  | { kind: "too-large"; error: string };

function detectDelimiter(sample: string): "\t" | "," | null {
  if (sample.includes("\t")) return "\t";
  return null;
}

export function parseDelimitedGrid(input: string, delimiter: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  const text = input.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index]!;
    const next = text[index + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        cell += '"';
        index += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
      continue;
    }

    if (char === delimiter) {
      row.push(cell);
      cell = "";
      continue;
    }

    if (char === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      continue;
    }

    cell += char;
  }

  if (cell.length > 0 || row.length > 0 || text.endsWith(delimiter) || text.endsWith("\n")) {
    row.push(cell);
    rows.push(row);
  }

  if (rows.length > 1 && rows[rows.length - 1]?.every((value) => value === "") && text.endsWith("\n")) {
    rows.pop();
  }

  const width = rows.reduce((max, current) => Math.max(max, current.length), 0);
  return rows.map((current) => Array.from({ length: width }, (_, column) => current[column] ?? ""));
}

export function parseClipboardText(
  input: string,
  limits: ImportLimits = DEFAULT_IMPORT_LIMITS,
): ClipboardParseResult {
  if (!input) return { kind: "empty" };

  const normalized = input.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const delimiter = detectDelimiter(normalized);
  const isGrid = Boolean(delimiter) || normalized.includes("\n");

  if (!isGrid) {
    return { kind: "cell", text: input };
  }

  const cells = parseDelimitedGrid(normalized, delimiter ?? "\t");
  if (cells.length === 0) return { kind: "empty" };
  if (cells.length > limits.maxRows || (cells[0]?.length ?? 0) > limits.maxColumns) {
    return {
      kind: "too-large",
      error: `Paste is limited to ${limits.maxRows} rows and ${limits.maxColumns} columns.`,
    };
  }
  return { kind: "grid", cells };
}

export function looksLikeSpreadsheetPaste(input: string): boolean {
  const normalized = input.replace(/\r\n/g, "\n");
  return normalized.includes("\t") || normalized.includes("\n");
}
