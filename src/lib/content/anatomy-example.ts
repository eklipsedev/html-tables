export const ANATOMY_CAPTION = "Product inventory";

export const ANATOMY_HEADERS = ["Product", "Category", "Stock"] as const;

export const ANATOMY_BODY = [
  ["Keyboard", "Accessories", "24"],
  ["Mouse", "Accessories", "48"],
  ["USB-C Hub", "Electronics", "16"],
] as const;

export const ANATOMY_FOOTER = {
  label: "Total stock",
  value: "88",
} as const;

export type AnatomyElement =
  | "table"
  | "caption"
  | "colgroup"
  | "col"
  | "thead"
  | "tbody"
  | "tfoot"
  | "tr"
  | "th"
  | "td"
  | "colspan"
  | "rowspan";

export const ANATOMY_ELEMENTS: AnatomyElement[] = [
  "table",
  "caption",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
  "colgroup",
  "col",
];

export const ANATOMY_HTML = `<table>
  <caption>Product inventory</caption>
  <colgroup>
    <col>
    <col>
    <col>
  </colgroup>
  <thead>
    <tr>
      <th scope="col">Product</th>
      <th scope="col">Category</th>
      <th scope="col">Stock</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Keyboard</td>
      <td>Accessories</td>
      <td>24</td>
    </tr>
    <tr>
      <td>Mouse</td>
      <td>Accessories</td>
      <td>48</td>
    </tr>
    <tr>
      <td>USB-C Hub</td>
      <td>Electronics</td>
      <td>16</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row" colspan="2">Total stock</th>
      <td>88</td>
    </tr>
  </tfoot>
</table>`;

export type AnatomyHtmlLine = {
  text: string;
  elements: AnatomyElement[];
};

export const ANATOMY_HTML_LINES: AnatomyHtmlLine[] = [
  { text: "<table>", elements: ["table"] },
  { text: "  <caption>Product inventory</caption>", elements: ["table", "caption"] },
  { text: "  <colgroup>", elements: ["table", "colgroup"] },
  { text: "    <col>", elements: ["table", "colgroup", "col"] },
  { text: "    <col>", elements: ["table", "colgroup"] },
  { text: "    <col>", elements: ["table", "colgroup"] },
  { text: "  </colgroup>", elements: ["table", "colgroup"] },
  { text: "  <thead>", elements: ["table", "thead"] },
  { text: "    <tr>", elements: ["table", "thead"] },
  { text: '      <th scope="col">Product</th>', elements: ["table", "thead", "th"] },
  { text: '      <th scope="col">Category</th>', elements: ["table", "thead"] },
  { text: '      <th scope="col">Stock</th>', elements: ["table", "thead"] },
  { text: "    </tr>", elements: ["table", "thead"] },
  { text: "  </thead>", elements: ["table", "thead"] },
  { text: "  <tbody>", elements: ["table", "tbody"] },
  { text: "    <tr>", elements: ["table", "tbody", "tr"] },
  { text: "      <td>Keyboard</td>", elements: ["table", "tbody", "tr", "td"] },
  { text: "      <td>Accessories</td>", elements: ["table", "tbody", "tr"] },
  { text: "      <td>24</td>", elements: ["table", "tbody", "tr"] },
  { text: "    </tr>", elements: ["table", "tbody", "tr"] },
  { text: "    <tr>", elements: ["table", "tbody"] },
  { text: "      <td>Mouse</td>", elements: ["table", "tbody"] },
  { text: "      <td>Accessories</td>", elements: ["table", "tbody"] },
  { text: "      <td>48</td>", elements: ["table", "tbody"] },
  { text: "    </tr>", elements: ["table", "tbody"] },
  { text: "    <tr>", elements: ["table", "tbody"] },
  { text: "      <td>USB-C Hub</td>", elements: ["table", "tbody"] },
  { text: "      <td>Electronics</td>", elements: ["table", "tbody"] },
  { text: "      <td>16</td>", elements: ["table", "tbody"] },
  { text: "    </tr>", elements: ["table", "tbody"] },
  { text: "  </tbody>", elements: ["table", "tbody"] },
  { text: "  <tfoot>", elements: ["table", "tfoot"] },
  { text: "    <tr>", elements: ["table", "tfoot"] },
  { text: '      <th scope="row" colspan="2">Total stock</th>', elements: ["table", "tfoot"] },
  { text: "      <td>88</td>", elements: ["table", "tfoot"] },
  { text: "    </tr>", elements: ["table", "tfoot"] },
  { text: "  </tfoot>", elements: ["table", "tfoot"] },
  { text: "</table>", elements: ["table"] },
];

export const ANATOMY_ELEMENT_COPY: Record<
  Exclude<AnatomyElement, "colspan" | "rowspan">,
  { title: string; summary: string }
> = {
  table: {
    title: "Table",
    summary: "Creates a grid of rows and columns for tabular data.",
  },
  caption: {
    title: "Caption",
    summary: "Names the table and should be the first child of table.",
  },
  colgroup: {
    title: "Column group",
    summary: "Groups columns so you can style or span them together.",
  },
  col: {
    title: "Column",
    summary: "Represents a column inside colgroup. It is not a visible cell.",
  },
  thead: {
    title: "Table head",
    summary: "Groups the header rows that label each column.",
  },
  tbody: {
    title: "Table body",
    summary: "Groups the main data rows of the table.",
  },
  tfoot: {
    title: "Table footer",
    summary: "Groups summary rows such as totals or notes.",
  },
  tr: {
    title: "Table row",
    summary: "Groups header or data cells into a single row.",
  },
  th: {
    title: "Table header cell",
    summary: "Defines a header cell that describes a column or row of data.",
  },
  td: {
    title: "Table data cell",
    summary: "Holds a data value inside a table row.",
  },
};
