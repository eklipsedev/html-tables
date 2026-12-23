export * from "./a11y";
export * from "./clipboard";
export * from "./css";
export * from "./csv";
export * from "./defaults";
export * from "./empty-table";
export * from "./escape";
export * from "./history";
export * from "./html";
export * from "./ids";
export * from "./json";
export * from "./jsx";
export * from "./markdown";
export * from "./mutations";
export * from "./presets";
export * from "./serialize";
export * from "./types";
export * from "./validate";

import { generateCss, generateCombined } from "./css";
import { generateHtml } from "./html";
import { exportCsv } from "./csv";
import { exportJson } from "./json";
import { generateJsx } from "./jsx";
import { exportMarkdown } from "./markdown";
import type { TableModel } from "./types";

export function generateOutput(table: TableModel): {
  html: string;
  css: string;
  combined: string;
  jsx: string;
  markdown: string;
  json: string;
  csv: string;
} {
  const html = generateHtml(table);
  const css = generateCss(table);
  return {
    html,
    css,
    combined: generateCombined(table, html, css),
    jsx: generateJsx(table),
    markdown: exportMarkdown(table),
    json: exportJson(table),
    csv: exportCsv(table),
  };
}
