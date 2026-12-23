import { cloneTable, createCell, createColumn, createRow, DEFAULT_STYLES } from "./defaults";
import type { CellContent, InlineMark, TableModel, TableRow } from "./types";
import { clampNumber, sanitizeClassName, sanitizeHref } from "./validate";

function bodyRows(table: TableModel): TableRow[] {
  return table.rows.filter((row) => row.kind === "body");
}

function reindexKinds(table: TableModel): TableModel {
  const next = cloneTable(table);
  const header = next.hasHeaderRow ? next.rows.filter((row) => row.kind === "header") : [];
  const footer = next.hasFooter ? next.rows.filter((row) => row.kind === "footer") : [];
  let body = next.rows.filter((row) => row.kind === "body");

  if (next.hasHeaderRow && header.length === 0) {
    const firstBody = body.shift();
    if (firstBody) {
      firstBody.kind = "header";
      firstBody.cells = firstBody.cells.map((cell, index) => ({
        ...cell,
        type: "header",
        content: cell.content.text ? cell.content : { ...cell.content, text: `Header ${index + 1}` },
      }));
      header.push(firstBody);
    } else {
      header.push(createRow(next.columns.length, "header"));
    }
  }

  if (!next.hasHeaderRow) {
    for (const row of header) {
      row.kind = "body";
      row.cells = row.cells.map((cell) => ({ ...cell, type: "text" }));
      body.unshift(row);
    }
    header.length = 0;
  }

  if (next.hasFooter && footer.length === 0) {
    footer.push(createRow(next.columns.length, "footer", Array.from({ length: next.columns.length }, () => "")));
  }

  if (!next.hasFooter) {
    footer.length = 0;
  }

  if (body.length === 0) {
    body = [createRow(next.columns.length, "body")];
  }

  next.rows = [...header, ...body, ...footer];
  return next;
}

export function setCaption(table: TableModel, caption: string): TableModel {
  const next = cloneTable(table);
  next.caption = caption;
  return next;
}

export function setClassName(table: TableModel, className: string): TableModel {
  const next = cloneTable(table);
  next.className = sanitizeClassName(className, table.className);
  return next;
}

export function setCellContent(
  table: TableModel,
  rowId: string,
  cellId: string,
  content: Partial<CellContent>,
): TableModel {
  const next = cloneTable(table);
  const row = next.rows.find((item) => item.id === rowId);
  const cell = row?.cells.find((item) => item.id === cellId);
  if (!cell) return table;
  cell.content = {
    text: content.text ?? cell.content.text,
    marks: content.marks ?? cell.content.marks,
    href: content.href === undefined ? cell.content.href : sanitizeHref(content.href),
  };
  return next;
}

export function toggleMark(
  table: TableModel,
  rowId: string,
  cellId: string,
  mark: InlineMark,
): TableModel {
  const next = cloneTable(table);
  const cell = next.rows.find((row) => row.id === rowId)?.cells.find((item) => item.id === cellId);
  if (!cell) return table;
  cell.content.marks = cell.content.marks.includes(mark)
    ? cell.content.marks.filter((item) => item !== mark)
    : [...cell.content.marks, mark];
  return next;
}

export function addRow(table: TableModel, atIndex?: number): TableModel {
  const next = cloneTable(table);
  const row = createRow(next.columns.length, "body");
  const footerIndex = next.rows.findIndex((item) => item.kind === "footer");
  const insertAt =
    atIndex ??
    (footerIndex === -1 ? next.rows.length : footerIndex);
  next.rows.splice(insertAt, 0, row);
  return next;
}

export function removeRow(table: TableModel, rowId: string): TableModel {
  const next = cloneTable(table);
  const row = next.rows.find((item) => item.id === rowId);
  if (!row) return table;
  if (row.kind === "body" && bodyRows(next).length <= 1) return table;
  next.rows = next.rows.filter((item) => item.id !== rowId);
  if (row.kind === "header") next.hasHeaderRow = false;
  if (row.kind === "footer") next.hasFooter = false;
  return reindexKinds(next);
}

export function insertRow(table: TableModel, rowId: string, position: "before" | "after"): TableModel {
  const index = table.rows.findIndex((row) => row.id === rowId);
  if (index === -1) return table;
  const target = table.rows[index]!;
  if (target.kind !== "body") return addRow(table);
  return addRow(table, position === "before" ? index : index + 1);
}

export function duplicateRow(table: TableModel, rowId: string): TableModel {
  const index = table.rows.findIndex((row) => row.id === rowId);
  const source = table.rows[index];
  if (!source || source.kind !== "body") return table;
  const next = cloneTable(table);
  const copy = createRow(
    next.columns.length,
    "body",
    source.cells.map((cell) => cell.content.text),
  );
  copy.cells = copy.cells.map((cell, cellIndex) => ({
    ...cell,
    content: structuredClone(source.cells[cellIndex]?.content ?? cell.content),
  }));
  next.rows.splice(index + 1, 0, copy);
  return next;
}

export function addColumn(table: TableModel, atIndex?: number): TableModel {
  const next = cloneTable(table);
  const insertAt = atIndex ?? next.columns.length;
  next.columns.splice(insertAt, 0, createColumn());
  next.rows = next.rows.map((row) => {
    const cells = [...row.cells];
    cells.splice(insertAt, 0, createCell(row.kind === "header" ? `Header ${insertAt + 1}` : "", row.kind === "header" ? "header" : "text"));
    return { ...row, cells };
  });
  return next;
}

export function removeColumn(table: TableModel, columnId: string): TableModel {
  if (table.columns.length <= 1) return table;
  const index = table.columns.findIndex((column) => column.id === columnId);
  if (index === -1) return table;
  const next = cloneTable(table);
  next.columns.splice(index, 1);
  next.rows = next.rows.map((row) => ({
    ...row,
    cells: row.cells.filter((_, cellIndex) => cellIndex !== index),
  }));
  return next;
}

export function insertColumn(table: TableModel, columnId: string, position: "before" | "after"): TableModel {
  const index = table.columns.findIndex((column) => column.id === columnId);
  if (index === -1) return table;
  return addColumn(table, position === "before" ? index : index + 1);
}

export function duplicateColumn(table: TableModel, columnId: string): TableModel {
  const index = table.columns.findIndex((column) => column.id === columnId);
  if (index === -1) return table;
  const next = addColumn(table, index + 1);
  next.rows = next.rows.map((row, rowIndex) => {
    const source = table.rows[rowIndex]?.cells[index];
    const target = row.cells[index + 1];
    if (source && target) {
      target.content = structuredClone(source.content);
    }
    return row;
  });
  return next;
}

export function resizeTable(table: TableModel, columnCount: number, rowCount: number): TableModel {
  let next = cloneTable(table);
  const columns = clampNumber(Math.round(columnCount), 1, 50);
  const rows = clampNumber(Math.round(rowCount), 1, 500);

  while (next.columns.length < columns) next = addColumn(next);
  while (next.columns.length > columns) next = removeColumn(next, next.columns[next.columns.length - 1]!.id);

  const targetTotal = rows;
  while (next.rows.length < targetTotal) next = addRow(next);
  while (next.rows.length > targetTotal) {
    const lastBody = [...next.rows].reverse().find((row) => row.kind === "body");
    if (!lastBody) break;
    next = removeRow(next, lastBody.id);
  }
  return next;
}

export function isCompleteSpreadsheetGrid(grid: string[][]): boolean {
  return grid.length >= 2 || (grid[0]?.length ?? 0) >= 2;
}

export function shouldReplacePristineDemonstration(
  table: TableModel,
  startRowIndex: number,
  startColumnIndex: number,
  grid: string[][],
): boolean {
  return (
    table.sourceKind === "sample" &&
    startRowIndex === 0 &&
    startColumnIndex === 0 &&
    isCompleteSpreadsheetGrid(grid)
  );
}

export function pasteGrid(
  table: TableModel,
  startRowIndex: number,
  startColumnIndex: number,
  grid: string[][],
): TableModel {
  let next = cloneTable(table);
  const neededRows = startRowIndex + grid.length;
  const neededCols = startColumnIndex + (grid[0]?.length ?? 0);

  while (next.columns.length < neededCols) next = addColumn(next);
  while (next.rows.length < neededRows) next = addRow(next);

  grid.forEach((gridRow, rowOffset) => {
    const row = next.rows[startRowIndex + rowOffset];
    if (!row) return;
    gridRow.forEach((value, columnOffset) => {
      const cell = row.cells[startColumnIndex + columnOffset];
      if (!cell) return;
      cell.content = { text: value, marks: [], href: null };
    });
  });

  return next;
}

export function clearCell(table: TableModel, rowId: string, cellId: string): TableModel {
  return setCellContent(table, rowId, cellId, { text: "", marks: [], href: null });
}

export function clearTableData(table: TableModel): TableModel {
  const next = cloneTable(table);
  next.rows = next.rows.map((row) => ({
    ...row,
    cells: row.cells.map((cell) => ({
      ...cell,
      content: { text: "", marks: [], href: null },
    })),
  }));
  return next;
}

export function resetStyles(table: TableModel): TableModel {
  const next = cloneTable(table);
  next.styles = structuredClone(DEFAULT_STYLES);
  return next;
}

export function setHeaderRow(table: TableModel, enabled: boolean): TableModel {
  const next = cloneTable(table);
  next.hasHeaderRow = enabled;
  return reindexKinds(next);
}

export function setHeaderColumn(table: TableModel, enabled: boolean): TableModel {
  const next = cloneTable(table);
  next.hasHeaderColumn = enabled;
  return next;
}

export function setFooter(table: TableModel, enabled: boolean): TableModel {
  const next = cloneTable(table);
  next.hasFooter = enabled;
  return reindexKinds(next);
}

export function updateStyles(table: TableModel, patch: Partial<TableModel["styles"]>): TableModel {
  const next = cloneTable(table);
  next.styles = { ...next.styles, ...patch };
  return next;
}

export function updateExport(table: TableModel, patch: Partial<TableModel["export"]>): TableModel {
  const next = cloneTable(table);
  next.export = { ...next.export, ...patch };
  return next;
}

export function replaceTable(table: TableModel): TableModel {
  return cloneTable(table);
}
