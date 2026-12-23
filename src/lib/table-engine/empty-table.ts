import type { TableModel } from "./types";

const DEFAULT_CAPTION = "Table 1";

function isPlaceholderHeader(text: string, columnIndex: number): boolean {
  return text === `Header ${columnIndex + 1}`;
}

export function hasMeaningfulTableContent(table: TableModel): boolean {
  if (table.sourceKind === "sample" || table.sourceKind === "example") {
    return true;
  }

  const caption = table.caption.trim();
  if (caption && caption !== DEFAULT_CAPTION) {
    return true;
  }

  return table.rows.some((row) =>
    row.cells.some((cell, columnIndex) => {
      const text = cell.content.text.trim();
      if (!text) return false;
      if (row.kind === "header" && isPlaceholderHeader(text, columnIndex)) {
        return false;
      }
      return true;
    }),
  );
}
