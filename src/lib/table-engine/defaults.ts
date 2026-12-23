import { createId, withDeterministicIds } from "./ids";
import type {
  CellContent,
  ExportPreferences,
  TableCell,
  TableColumn,
  TableModel,
  TableRow,
  TableStyles,
} from "./types";
import { TABLE_MODEL_VERSION } from "./types";

export const DEFAULT_CLASS_NAME = "table_component";

export function emptyContent(text = ""): CellContent {
  return { text, marks: [], href: null };
}

export function createCell(text = "", type: TableCell["type"] = "text"): TableCell {
  return {
    id: createId("cell"),
    content: emptyContent(text),
    type,
    rowspan: 1,
    colspan: 1,
  };
}

export function createColumn(): TableColumn {
  return { id: createId("col") };
}

export function createRow(
  columnCount: number,
  kind: TableRow["kind"],
  values?: string[],
): TableRow {
  return {
    id: createId("row"),
    kind,
    cells: Array.from({ length: columnCount }, (_, index) =>
      createCell(values?.[index] ?? (kind === "header" ? `Header ${index + 1}` : ""), kind === "header" ? "header" : "text"),
    ),
  };
}

export const DEFAULT_STYLES: TableStyles = {
  width: { value: 100, unit: "%" },
  height: null,
  tableLayout: "fixed",
  responsiveOverflow: true,
  minWidth: null,
  headerBackground: "#eceff1",
  headerTextColor: "#000000",
  bodyBackground: "#ffffff",
  bodyTextColor: "#000000",
  stripedRows: false,
  stripeBackground: "#f4f4f5",
  stripeTextColor: "#18181b",
  borderColor: "#dededf",
  borderWidth: { value: 1, unit: "px" },
  borderStyle: "solid",
  borderCollapse: "collapse",
  borderSpacing: { value: 0, unit: "px" },
  borderRadius: null,
  fontFamily: "inherit",
  fontSize: { value: 14, unit: "px" },
  textAlign: "left",
  verticalAlign: "middle",
  fontWeight: "400",
  paddingX: { value: 8, unit: "px" },
  paddingY: { value: 6, unit: "px" },
  captionAlign: "left",
  captionSide: "top",
};

export const DEFAULT_EXPORT: ExportPreferences = {
  includeCss: true,
  includeResponsiveWrapper: true,
  minify: false,
  includeAttribution: false,
};

export function createDefaultTable(): TableModel {
  return withDeterministicIds(() => {
    const columnCount = 4;
    const columns = Array.from({ length: columnCount }, () => createColumn());

    return {
      version: TABLE_MODEL_VERSION,
      id: createId("table"),
      caption: "Table 1",
      className: DEFAULT_CLASS_NAME,
      columns,
      rows: [
        createRow(columnCount, "header"),
        createRow(columnCount, "body"),
        createRow(columnCount, "body"),
        createRow(columnCount, "body"),
        createRow(columnCount, "body"),
      ],
      hasHeaderRow: true,
      hasHeaderColumn: false,
      hasFooter: false,
      styles: structuredClone(DEFAULT_STYLES),
      export: structuredClone(DEFAULT_EXPORT),
      sourceKind: "blank",
    };
  });
}

export function createSampleTable(): TableModel {
  return withDeterministicIds(() => {
    const headers = ["Product", "Category", "Price", "Stock"];
    const data = [
      ["Keyboard", "Accessories", "$129.00", "24"],
      ["Wireless Mouse", "Accessories", "$59.00", "48"],
      ["USB-C Hub", "Electronics", "$79.00", "16"],
      ["Laptop Stand", "Office", "$49.00", "32"],
      ["Desk Mat", "Office", "$29.00", "64"],
    ];
    const columnCount = headers.length;
    const columns = Array.from({ length: columnCount }, () => createColumn());

    return {
      version: TABLE_MODEL_VERSION,
      id: createId("table"),
      caption: "Product inventory",
      className: DEFAULT_CLASS_NAME,
      columns,
      rows: [createRow(columnCount, "header", headers), ...data.map((values) => createRow(columnCount, "body", values))],
      hasHeaderRow: true,
      hasHeaderColumn: false,
      hasFooter: false,
      styles: {
        ...structuredClone(DEFAULT_STYLES),
        headerBackground: "#202124",
        headerTextColor: "#ffffff",
        paddingX: { value: 12, unit: "px" },
        paddingY: { value: 10, unit: "px" },
        borderColor: "#e2e4e9",
      },
      export: structuredClone(DEFAULT_EXPORT),
      sourceKind: "sample",
    };
  });
}

export function cloneTable(table: TableModel): TableModel {
  return structuredClone(table);
}
