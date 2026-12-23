export const TABLE_MODEL_VERSION = 1 as const;

export type InlineMark = "bold" | "italic" | "underline" | "strike";

export type CellType = "text" | "number" | "header";

export type CellContent = {
  text: string;
  marks: InlineMark[];
  href: string | null;
};

export type TableCell = {
  id: string;
  content: CellContent;
  type: CellType;
  rowspan: number;
  colspan: number;
};

export type RowKind = "header" | "body" | "footer";

export type TableRow = {
  id: string;
  kind: RowKind;
  cells: TableCell[];
};

export type TableColumn = {
  id: string;
};

export type CssUnit = "px" | "%" | "em" | "rem" | "ch" | "vh" | "vw";

export type CssLength = {
  value: number;
  unit: CssUnit;
};

export type BorderStyle =
  | "solid"
  | "dotted"
  | "dashed"
  | "double"
  | "groove"
  | "ridge"
  | "inset"
  | "outset"
  | "none";

export type TableLayout = "auto" | "fixed";
export type TextAlign = "left" | "center" | "right";
export type VerticalAlign = "top" | "middle" | "bottom";
export type CaptionAlign = "left" | "center" | "right";
export type CaptionSide = "top" | "bottom";
export type FontWeight = "400" | "500" | "600" | "700";

export type TableStyles = {
  width: CssLength;
  height: CssLength | null;
  tableLayout: TableLayout;
  responsiveOverflow: boolean;
  minWidth: CssLength | null;
  headerBackground: string;
  headerTextColor: string;
  bodyBackground: string;
  bodyTextColor: string;
  stripedRows: boolean;
  stripeBackground: string;
  stripeTextColor: string;
  borderColor: string;
  borderWidth: CssLength;
  borderStyle: BorderStyle;
  borderCollapse: "collapse" | "separate";
  borderSpacing: CssLength;
  borderRadius: CssLength | null;
  fontFamily: string;
  fontSize: CssLength;
  textAlign: TextAlign;
  verticalAlign: VerticalAlign;
  fontWeight: FontWeight;
  paddingX: CssLength;
  paddingY: CssLength;
  captionAlign: CaptionAlign;
  captionSide: CaptionSide;
};

export type ExportPreferences = {
  includeCss: boolean;
  includeResponsiveWrapper: boolean;
  minify: boolean;
  includeAttribution: boolean;
};

export type TableSourceKind =
  | "sample"
  | "blank"
  | "user"
  | "restored"
  | "imported"
  | "example";

export type TableModel = {
  version: typeof TABLE_MODEL_VERSION;
  id: string;
  caption: string;
  className: string;
  columns: TableColumn[];
  rows: TableRow[];
  hasHeaderRow: boolean;
  hasHeaderColumn: boolean;
  hasFooter: boolean;
  styles: TableStyles;
  export: ExportPreferences;
  sourceKind: TableSourceKind;
};

export type GridPaste = {
  cells: string[][];
};

export type ImportLimits = {
  maxFileBytes: number;
  maxRows: number;
  maxColumns: number;
};

export const DEFAULT_IMPORT_LIMITS: ImportLimits = {
  maxFileBytes: 1_000_000,
  maxRows: 500,
  maxColumns: 50,
};
