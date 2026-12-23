import { generateCss } from "./css";
import { sanitizeClassName, sanitizeHref } from "./validate";
import type { CellContent, TableModel, TableRow } from "./types";

function indent(level: number): string {
  return "  ".repeat(level);
}

function jsxText(content: CellContent): string {
  let node = `{${JSON.stringify(content.text)}}`;
  if (content.marks.includes("strike")) node = `<s>${node}</s>`;
  if (content.marks.includes("underline")) node = `<u>${node}</u>`;
  if (content.marks.includes("italic")) node = `<em>${node}</em>`;
  if (content.marks.includes("bold")) node = `<strong>${node}</strong>`;
  const href = sanitizeHref(content.href);
  if (href) node = `<a href=${JSON.stringify(href)}>${node}</a>`;
  return node;
}

function renderJsxRow(row: TableRow, table: TableModel, level: number): string {
  const cells = row.cells
    .map((cell, columnIndex) => {
      const header = row.kind === "header" || (table.hasHeaderColumn && columnIndex === 0);
      const tag = header ? "th" : "td";
      const scope = row.kind === "header" ? ' scope="col"' : table.hasHeaderColumn && columnIndex === 0 ? ' scope="row"' : "";
      const span = `${cell.colspan > 1 ? ` colSpan={${cell.colspan}}` : ""}${cell.rowspan > 1 ? ` rowSpan={${cell.rowspan}}` : ""}`;
      return `${indent(level + 1)}<${tag}${scope}${span}>${jsxText(cell.content)}</${tag}>`;
    })
    .join("\n");
  return `${indent(level)}<tr>\n${cells}\n${indent(level)}</tr>`;
}

function renderSection(tag: "thead" | "tbody" | "tfoot", rows: TableRow[], table: TableModel): string {
  if (rows.length === 0) return "";
  return `${indent(3)}<${tag}>\n${rows.map((row) => renderJsxRow(row, table, 4)).join("\n")}\n${indent(3)}</${tag}>`;
}

export function generateJsx(table: TableModel): string {
  const className = sanitizeClassName(table.className);
  const css = generateCss({ ...table, export: { ...table.export, minify: false } });
  const caption = table.caption.trim()
    ? `${indent(4)}<caption>{${JSON.stringify(table.caption)}}</caption>\n`
    : "";
  const sections = [
    renderSection("thead", table.rows.filter((row) => row.kind === "header"), table),
    renderSection("tbody", table.rows.filter((row) => row.kind === "body"), table),
    renderSection("tfoot", table.rows.filter((row) => row.kind === "footer"), table),
  ]
    .filter(Boolean)
    .join("\n");

  const tableJsx = `${indent(3)}<table>\n${caption}${sections}\n${indent(3)}</table>`;
  const inner = table.export.includeResponsiveWrapper
    ? `${indent(2)}<div className="${className}">\n${tableJsx}\n${indent(2)}</div>`
    : tableJsx.replaceAll(`${indent(3)}`, `${indent(2)}`);

  return `const tableCss = ${JSON.stringify(css)};

export function HtmlTable() {
  return (
    <>
      <style>{tableCss}</style>
${inner}
    </>
  );
}
`;
}
