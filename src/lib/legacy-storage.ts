import { createColumn, createRow, DEFAULT_EXPORT, DEFAULT_STYLES } from "./table-engine/defaults";
import type { CellContent, InlineMark, TableModel, TableStyles } from "./table-engine/types";
import { TABLE_MODEL_VERSION } from "./table-engine/types";
import { isValidClassName } from "./table-engine/validate";
import { createId, withDeterministicIds } from "./table-engine/ids";

export const LEGACY_CODE_KEY = "tableCode";
export const LEGACY_SETTINGS_KEY = "tableSettings";
export const LEGACY_STYLES_KEY = "tableStyles";
export const LEGACY_MIGRATION_FLAG = "htmltables.generator.legacy-migrated.v1";

type LegacySettings = {
  autosave?: boolean;
  generateCSS?: boolean;
  minifyCode?: boolean;
  stripes?: boolean;
};

type LegacyStyles = {
  CLASS_NAME_INPUT?: string;
  LAYOUT_DROPDOWN?: string;
  HEIGHT_INPUT?: string;
  HEIGHT_DROPDOWN?: string;
  WIDTH_INPUT?: string;
  WIDTH_DROPDOWN?: string;
  HEADER_BG_COLOR_INPUT?: string;
  HEADER_TEXT_COLOR_INPUT?: string;
  BODY_BG_COLOR_INPUT?: string;
  BODY_TEXT_COLOR_INPUT?: string;
  STRIPES_BG_COLOR_INPUT?: string;
  STRIPES_TEXT_COLOR_INPUT?: string;
  BORDER_COLOR_INPUT?: string;
  BORDER_STYLE_DROPDOWN?: string;
  BORDER_WIDTH_INPUT?: string;
  BORDER_WIDTH_DROPDOWN?: string;
  BORDER_COLLAPSE_DROPDOWN?: string;
  BORDER_SPACING_INPUT?: string;
  BORDER_SPACING_DROPDOWN?: string;
  CELL_TEXT_ALIGN_DROPDOWN?: string;
  CELL_PADDING_INPUT?: string;
  CELL_PADDING_DROPDOWN?: string;
  CAPTION_ALIGN_DROPDOWN?: string;
  CAPTION_SIDE_DROPDOWN?: string;
};

function decodeLegacyJson(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function stripTags(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function marksFromHtml(html: string): InlineMark[] {
  const marks: InlineMark[] = [];
  if (/<(strong|b)\b/i.test(html)) marks.push("bold");
  if (/<(em|i)\b/i.test(html)) marks.push("italic");
  if (/<u\b/i.test(html)) marks.push("underline");
  if (/<(s|strike|del)\b/i.test(html)) marks.push("strike");
  return marks;
}

function hrefFromHtml(html: string): string | null {
  const match = html.match(/<a\b[^>]*href=["']([^"']+)["']/i);
  return match?.[1] ?? null;
}

function cellFromHtml(html: string): CellContent {
  return {
    text: stripTags(html),
    marks: marksFromHtml(html),
    href: hrefFromHtml(html),
  };
}

export function parseLegacyTableHtml(html: string): { caption: string; rows: string[][]; header: boolean } | null {
  if (!html || typeof html !== "string") return null;
  const tableMatch = html.match(/<table\b[^>]*>([\s\S]*?)<\/table>/i);
  const source = tableMatch?.[1] ?? html;
  const caption = stripTags(source.match(/<caption\b[^>]*>([\s\S]*?)<\/caption>/i)?.[1] ?? "");
  const rowHtml = [...source.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map((match) => match[1] ?? "");
  if (rowHtml.length === 0) return null;
  const rows = rowHtml.map((row) =>
    [...row.matchAll(/<(th|td)\b[^>]*>([\s\S]*?)<\/(th|td)>/gi)].map((cell) => cell[2] ?? ""),
  );
  if (rows.some((row) => row.length === 0)) return null;
  const header = /<th\b/i.test(rowHtml[0] ?? "");
  return { caption, rows, header };
}

function cssLength(value: string | undefined, unit: string | undefined): TableStyles["width"] {
  const parsed = Number.parseFloat(value ?? "0");
  const allowed = ["px", "%", "em", "rem", "ch", "vh", "vw"] as const;
  const nextUnit = allowed.includes((unit ?? "px") as (typeof allowed)[number])
    ? ((unit ?? "px") as TableStyles["width"]["unit"])
    : "px";
  return { value: Number.isFinite(parsed) ? parsed : 0, unit: nextUnit };
}

export function mapLegacyStyles(raw: unknown): Partial<TableStyles> & { className?: string; stripedRows?: boolean } {
  if (!raw || typeof raw !== "object") return {};
  const styles = raw as LegacyStyles;
  return {
    className: styles.CLASS_NAME_INPUT,
    tableLayout: styles.LAYOUT_DROPDOWN === "auto" ? "auto" : "fixed",
    width: cssLength(styles.WIDTH_INPUT, styles.WIDTH_DROPDOWN),
    height: styles.HEIGHT_INPUT ? cssLength(styles.HEIGHT_INPUT, styles.HEIGHT_DROPDOWN) : null,
    headerBackground: styles.HEADER_BG_COLOR_INPUT,
    headerTextColor: styles.HEADER_TEXT_COLOR_INPUT,
    bodyBackground: styles.BODY_BG_COLOR_INPUT,
    bodyTextColor: styles.BODY_TEXT_COLOR_INPUT,
    stripeBackground: styles.STRIPES_BG_COLOR_INPUT,
    stripeTextColor: styles.STRIPES_TEXT_COLOR_INPUT,
    borderColor: styles.BORDER_COLOR_INPUT,
    borderStyle: (styles.BORDER_STYLE_DROPDOWN as TableStyles["borderStyle"]) || undefined,
    borderWidth: cssLength(styles.BORDER_WIDTH_INPUT, styles.BORDER_WIDTH_DROPDOWN),
    borderCollapse: styles.BORDER_COLLAPSE_DROPDOWN === "separate" ? "separate" : "collapse",
    borderSpacing: cssLength(styles.BORDER_SPACING_INPUT, styles.BORDER_SPACING_DROPDOWN),
    textAlign: (styles.CELL_TEXT_ALIGN_DROPDOWN as TableStyles["textAlign"]) || undefined,
    paddingX: cssLength(styles.CELL_PADDING_INPUT, styles.CELL_PADDING_DROPDOWN),
    paddingY: cssLength(styles.CELL_PADDING_INPUT, styles.CELL_PADDING_DROPDOWN),
    captionAlign: (styles.CAPTION_ALIGN_DROPDOWN as TableStyles["captionAlign"]) || undefined,
    captionSide: (styles.CAPTION_SIDE_DROPDOWN as TableStyles["captionSide"]) || undefined,
  };
}

export function tableFromLegacyHtml(
  html: string,
  stylesRaw: unknown,
  settingsRaw: unknown,
): TableModel | null {
  const parsed = parseLegacyTableHtml(html);
  if (!parsed) return null;
  const width = parsed.rows.reduce((max, row) => Math.max(max, row.length), 0);
  if (width < 1) return null;
  const legacyStyles = mapLegacyStyles(stylesRaw);
  const settings = (settingsRaw && typeof settingsRaw === "object" ? settingsRaw : {}) as LegacySettings;
  const className = isValidClassName(legacyStyles.className ?? "") ? legacyStyles.className! : "table_component";

  return withDeterministicIds(() => {
    const columns = Array.from({ length: width }, () => createColumn());
    const rows = parsed.rows.map((values, index) => {
      const kind = parsed.header && index === 0 ? "header" : "body";
      const row = createRow(width, kind, values.map((value) => stripTags(value)));
      row.cells = row.cells.map((cell, cellIndex) => ({
        ...cell,
        id: createId("cell"),
        content: cellFromHtml(values[cellIndex] ?? ""),
      }));
      return row;
    });

    return {
      version: TABLE_MODEL_VERSION,
      id: createId("table"),
      caption: parsed.caption || "Table 1",
      className,
      columns,
      rows,
      hasHeaderRow: parsed.header,
      hasHeaderColumn: false,
      hasFooter: false,
      styles: {
        ...structuredClone(DEFAULT_STYLES),
        ...Object.fromEntries(Object.entries(legacyStyles).filter(([key]) => key !== "className")),
        stripedRows: settings.stripes === true,
      } as TableStyles,
      export: {
        ...structuredClone(DEFAULT_EXPORT),
        includeCss: settings.generateCSS !== false,
        minify: settings.minifyCode === true,
      },
      sourceKind: "restored",
    };
  });
}

export function readLegacyMigrationInput(storage: {
  getItem(key: string): string | null;
}): { html: string; styles: unknown; settings: unknown } | null {
  const code = decodeLegacyJson(storage.getItem(LEGACY_CODE_KEY));
  if (typeof code !== "string" || !code.includes("<")) return null;
  return {
    html: code,
    styles: decodeLegacyJson(storage.getItem(LEGACY_STYLES_KEY)),
    settings: decodeLegacyJson(storage.getItem(LEGACY_SETTINGS_KEY)),
  };
}
