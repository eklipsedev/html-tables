import { escapeCssString } from "./escape";
import {
  isSafeCssFontFamily,
  sanitizeClassName,
  sanitizeHexColor,
} from "./validate";
import type { CssLength, TableModel, TableStyles } from "./types";

function length(value: CssLength): string {
  return `${value.value}${value.unit}`;
}

function color(value: string, fallback: string): string {
  return sanitizeHexColor(value, fallback);
}

function rule(selector: string, declarations: Array<[string, string | null]>, minify: boolean): string {
  const body = declarations
    .filter((entry): entry is [string, string] => Boolean(entry[1]))
    .map(([property, value]) => (minify ? `${property}:${value}` : `  ${property}: ${value};`))
    .join(minify ? ";" : "\n");

  if (!body) return "";
  return minify ? `${selector}{${body}}` : `${selector} {\n${body}\n}`;
}

export function generateCss(table: TableModel): string {
  const minify = table.export.minify;
  const className = sanitizeClassName(table.className);
  const styles = table.styles;
  const scope = `.${className}`;
  const fontFamily = isSafeCssFontFamily(styles.fontFamily) ? styles.fontFamily : "inherit";
  const radius = styles.borderRadius ? length(styles.borderRadius) : null;
  const blocks: string[] = [];

  if (table.export.includeResponsiveWrapper) {
    blocks.push(
      rule(
        scope,
        [
          ["overflow", styles.responsiveOverflow ? "auto" : "visible"],
          ["width", "100%"],
        ],
        minify,
      ),
    );
  }

  blocks.push(
    rule(
      table.export.includeResponsiveWrapper ? `${scope} table` : `${scope}`,
      [
        ["width", length(styles.width)],
        ["height", styles.height ? length(styles.height) : null],
        ["min-width", styles.minWidth ? length(styles.minWidth) : null],
        ["table-layout", styles.tableLayout],
        ["border-collapse", styles.borderCollapse],
        [
          "border-spacing",
          styles.borderCollapse === "separate" ? length(styles.borderSpacing) : null,
        ],
        ["border", `${length(styles.borderWidth)} ${styles.borderStyle} ${color(styles.borderColor, "#dededf")}`],
        ["border-radius", radius],
        ["font-family", fontFamily === "inherit" ? "inherit" : `"${escapeCssString(fontFamily)}"`],
        ["font-size", length(styles.fontSize)],
        ["font-weight", styles.fontWeight],
        ["text-align", styles.textAlign],
        ["caption-side", styles.captionSide],
      ],
      minify,
    ),
  );

  const cellSelector = table.export.includeResponsiveWrapper
    ? `${scope} th, ${scope} td`
    : `${scope} th, ${scope} td`;

  blocks.push(
    rule(
      cellSelector,
      [
        ["border", `${length(styles.borderWidth)} ${styles.borderStyle} ${color(styles.borderColor, "#dededf")}`],
        ["padding", `${length(styles.paddingY)} ${length(styles.paddingX)}`],
        ["text-align", styles.textAlign],
        ["vertical-align", styles.verticalAlign],
      ],
      minify,
    ),
  );

  blocks.push(
    rule(
      `${scope} th`,
      [
        ["background-color", color(styles.headerBackground, "#eceff1")],
        ["color", color(styles.headerTextColor, "#000000")],
        ["font-weight", "600"],
      ],
      minify,
    ),
  );

  blocks.push(
    rule(
      `${scope} td`,
      [
        ["background-color", color(styles.bodyBackground, "#ffffff")],
        ["color", color(styles.bodyTextColor, "#000000")],
      ],
      minify,
    ),
  );

  if (styles.stripedRows) {
    blocks.push(
      rule(
        `${scope} tbody tr:nth-child(even) td`,
        [
          ["background-color", color(styles.stripeBackground, "#f4f4f5")],
          ["color", color(styles.stripeTextColor, "#18181b")],
        ],
        minify,
      ),
    );
  }

  blocks.push(
    rule(
      `${scope} caption`,
      [
        ["caption-side", styles.captionSide],
        ["text-align", styles.captionAlign],
        ["padding", `${length(styles.paddingY)} 0`],
        ["font-weight", "600"],
      ],
      minify,
    ),
  );

  return blocks.filter(Boolean).join(minify ? "" : "\n\n");
}

export function generateCombined(table: TableModel, html: string, css: string): string {
  if (!table.export.includeCss) return html;
  if (table.export.minify) return `<style>${css}</style>${html}`;
  return `<style>\n${css}\n</style>\n${html}`;
}

export function previewStyle(styles: TableStyles): Record<string, string> {
  return {
    width: length(styles.width),
    tableLayout: styles.tableLayout,
    borderCollapse: styles.borderCollapse,
    fontSize: length(styles.fontSize),
    textAlign: styles.textAlign,
  };
}
