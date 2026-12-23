import type { TableModel } from "./types";

export type AccessibilityIssue = {
  id: string;
  severity: "warning" | "info";
  message: string;
};

export function checkAccessibility(table: TableModel): AccessibilityIssue[] {
  const issues: AccessibilityIssue[] = [];

  if (!table.caption.trim()) {
    issues.push({
      id: "caption",
      severity: "warning",
      message: "Add a caption so the table has an accessible name.",
    });
  }

  if (!table.hasHeaderRow && !table.hasHeaderColumn) {
    issues.push({
      id: "headers",
      severity: "warning",
      message: "Use a header row or header column so cells can be associated with labels.",
    });
  }

  const emptyHeaders = table.rows
    .filter((row) => row.kind === "header")
    .flatMap((row) => row.cells)
    .filter((cell) => !cell.content.text.trim());

  if (emptyHeaders.length > 0) {
    issues.push({
      id: "empty-headers",
      severity: "info",
      message: "One or more header cells are empty.",
    });
  }

  return issues;
}
