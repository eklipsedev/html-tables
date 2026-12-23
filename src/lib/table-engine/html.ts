import { escapeHtml } from "./escape";
import { sanitizeClassName, sanitizeHref } from "./validate";
import type { CellContent, TableCell, TableModel, TableRow } from "./types";

function wrapMarks(html: string, content: CellContent): string {
  let output = html;
  if (content.marks.includes("strike")) output = `<s>${output}</s>`;
  if (content.marks.includes("underline")) output = `<u>${output}</u>`;
  if (content.marks.includes("italic")) output = `<em>${output}</em>`;
  if (content.marks.includes("bold")) output = `<strong>${output}</strong>`;
  const href = sanitizeHref(content.href);
  if (href) {
    output = `<a href="${escapeHtml(href)}">${output}</a>`;
  }
  return output;
}

export function renderCellContent(content: CellContent): string {
  return wrapMarks(escapeHtml(content.text), content);
}

function cellTag(row: TableRow, cell: TableCell, columnIndex: number, table: TableModel): string {
  const isHeaderCell =
    row.kind === "header" || (table.hasHeaderColumn && columnIndex === 0);
  const tag = isHeaderCell ? "th" : "td";
  const scope =
    row.kind === "header" ? ' scope="col"' : table.hasHeaderColumn && columnIndex === 0 ? ' scope="row"' : "";
  const span =
    `${cell.colspan > 1 ? ` colspan="${cell.colspan}"` : ""}${cell.rowspan > 1 ? ` rowspan="${cell.rowspan}"` : ""}`;
  return `<${tag}${scope}${span}>${renderCellContent(cell.content)}</${tag}>`;
}

function renderRow(row: TableRow, table: TableModel, indent: string, minify: boolean): string {
  const cells = row.cells
    .map((cell, index) => `${minify ? "" : `${indent}  `}${cellTag(row, cell, index, table)}`)
    .join(minify ? "" : "\n");
  if (minify) return `<tr>${row.cells.map((cell, index) => cellTag(row, cell, index, table)).join("")}</tr>`;
  return `${indent}<tr>\n${cells}\n${indent}</tr>`;
}

function renderSection(
  tag: "thead" | "tbody" | "tfoot",
  rows: TableRow[],
  table: TableModel,
  minify: boolean,
): string {
  if (rows.length === 0) return "";
  if (minify) {
    return `<${tag}>${rows.map((row) => renderRow(row, table, "", true)).join("")}</${tag}>`;
  }
  return `  <${tag}>\n${rows.map((row) => renderRow(row, table, "    ", false)).join("\n")}\n  </${tag}>`;
}

export function generateHtml(table: TableModel): string {
  const minify = table.export.minify;
  const className = sanitizeClassName(table.className);
  const headerRows = table.rows.filter((row) => row.kind === "header");
  const bodyRows = table.rows.filter((row) => row.kind === "body");
  const footerRows = table.rows.filter((row) => row.kind === "footer");
  const caption = table.caption.trim()
    ? minify
      ? `<caption>${escapeHtml(table.caption)}</caption>`
      : `  <caption>${escapeHtml(table.caption)}</caption>`
    : "";

  const tableHtml = minify
    ? `<table>${caption}${renderSection("thead", headerRows, table, true)}${renderSection("tbody", bodyRows, table, true)}${renderSection("tfoot", footerRows, table, true)}</table>`
    : `<table>\n${caption ? `${caption}\n` : ""}${[renderSection("thead", headerRows, table, false), renderSection("tbody", bodyRows, table, false), renderSection("tfoot", footerRows, table, false)].filter(Boolean).join("\n")}\n</table>`;

  const attribution = table.export.includeAttribution
    ? minify
      ? `<p>Made with <a href="https://www.htmltables.io/">HTML Tables</a></p>`
      : `  <p>Made with <a href="https://www.htmltables.io/">HTML Tables</a></p>`
    : "";

  if (!table.export.includeResponsiveWrapper) {
    return attribution ? `${tableHtml}${minify ? "" : "\n"}${attribution}` : tableHtml;
  }

  if (minify) {
    return `<div class="${escapeHtml(className)}">${tableHtml}${attribution}</div>`;
  }

  return `<div class="${escapeHtml(className)}">\n${tableHtml
    .split("\n")
    .map((line) => `  ${line}`)
    .join("\n")}${attribution ? `\n${attribution}` : ""}\n</div>`;
}
