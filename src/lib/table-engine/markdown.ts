import { parseCsv, type CsvParseResult } from "./csv";
import type { TableModel } from "./types";

function splitMarkdownRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  const cells: string[] = [];
  let current = "";
  for (let index = 0; index < trimmed.length; index += 1) {
    const char = trimmed[index];
    if (char === "\\" && trimmed[index + 1] === "|") {
      current += "|";
      index += 1;
      continue;
    }
    if (char === "|") {
      cells.push(current.trim());
      current = "";
      continue;
    }
    current += char ?? "";
  }
  cells.push(current.trim());
  return cells;
}

function isSeparator(line: string): boolean {
  return /^\s*\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line);
}

export function parseMarkdownTable(input: string): CsvParseResult {
  const lines = input
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const tableLines = lines.filter((line) => line.includes("|"));
  if (tableLines.length < 2) {
    return { ok: false, error: "Paste a Markdown table with a header row and at least one data row." };
  }

  const rows = tableLines.filter((line) => !isSeparator(line)).map(splitMarkdownRow);
  if (rows.length === 0 || (rows[0]?.length ?? 0) === 0) {
    return { ok: false, error: "Could not parse the Markdown table." };
  }

  return parseCsv(rows.map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")).join("\n"));
}

export function exportMarkdown(table: TableModel): string {
  const rows = table.rows.map((row) => row.cells.map((cell) => cell.content.text.replace(/\|/g, "\\|")));
  if (rows.length === 0) return "";
  const header = rows[0] ?? [];
  const divider = header.map(() => "---");
  const body = table.hasHeaderRow ? rows.slice(1) : rows;
  const head = table.hasHeaderRow ? header : header.map((_, index) => `Column ${index + 1}`);
  const data = table.hasHeaderRow ? body : rows;
  return [`| ${head.join(" | ")} |`, `| ${divider.join(" | ")} |`, ...data.map((row) => `| ${row.join(" | ")} |`)].join(
    "\n",
  );
}
