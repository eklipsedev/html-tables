import {
  createDefaultTable,
  createRow,
  setCaption,
  setCellContent,
  setFooter,
  updateStyles,
  withDeterministicIds,
  type TableModel,
} from "@/lib/table-engine";
import { ANATOMY_BODY, ANATOMY_CAPTION, ANATOMY_FOOTER, ANATOMY_HEADERS } from "./anatomy-example";

function fill(table: TableModel, values: string[][]): TableModel {
  let next = table;
  values.forEach((row, rowIndex) => {
    row.forEach((text, columnIndex) => {
      const targetRow = next.rows[rowIndex];
      const cell = targetRow?.cells[columnIndex];
      if (!targetRow || !cell) return;
      next = setCellContent(next, targetRow.id, cell.id, { text });
    });
  });
  return next;
}

function documentationStyles(table: TableModel): TableModel {
  return updateStyles(table, {
    headerBackground: "#202124",
    headerTextColor: "#ffffff",
    stripedRows: true,
    stripeBackground: "#f7f8fa",
    paddingX: { value: 12, unit: "px" },
    paddingY: { value: 10, unit: "px" },
    borderColor: "#e2e4e9",
  });
}

export function createStickyHeaderExample(): TableModel {
  return withDeterministicIds(() => {
    let table = createDefaultTable();
    table = setCaption(table, "Inventory");
    table = fill(table, [
      ["Product", "Price", "Stock", "Status"],
      ["Apple", "2.99", "12", "In stock"],
      ["Orange", "3.49", "20", "In stock"],
      ["Banana", "1.29", "0", "Sold out"],
      ["Mango", "4.50", "7", "Low"],
    ]);
    return updateStyles(table, {
      stripedRows: true,
      headerBackground: "#18181b",
      headerTextColor: "#ffffff",
    });
  });
}

export function createProductInventoryExample(): TableModel {
  return withDeterministicIds(() => {
    const columnCount = 3;
    let table = createDefaultTable();
    table.columns = table.columns.slice(0, columnCount);
    table.rows = [
      createRow(columnCount, "header", [...ANATOMY_HEADERS]),
      ...ANATOMY_BODY.map((values) => createRow(columnCount, "body", [...values])),
    ];
    table.hasHeaderRow = true;
    table.hasFooter = false;
    table = setCaption(table, ANATOMY_CAPTION);
    table = setFooter(table, true);
    const footer = table.rows.find((row) => row.kind === "footer");
    if (footer?.cells[0] && footer.cells[1]) {
      footer.cells[0].content.text = ANATOMY_FOOTER.label;
      footer.cells[0].colspan = 2;
      footer.cells[1].content.text = ANATOMY_FOOTER.value;
      footer.cells.splice(2);
    }
    table.export = {
      ...table.export,
      includeCss: true,
      includeResponsiveWrapper: false,
      minify: false,
      includeAttribution: false,
    };
    return documentationStyles(table);
  });
}

export function createLanguagesExample(): TableModel {
  return withDeterministicIds(() => {
    let table = createDefaultTable();
    table.columns = table.columns.slice(0, 2);
    table.rows = [
      createRow(2, "header", ["Language", "Primary purpose"]),
      createRow(2, "body", ["HTML", "Structure"]),
      createRow(2, "body", ["CSS", "Presentation"]),
      createRow(2, "body", ["JavaScript", "Interactivity"]),
    ];
    table.hasHeaderRow = true;
    table.hasFooter = false;
    table = setCaption(table, "Web technologies");
    table.export = { ...table.export, includeResponsiveWrapper: false, includeAttribution: false };
    return documentationStyles(table);
  });
}

export type HandAuthoredExample = {
  id: string;
  title: string;
  html: string;
  css?: string;
  previewHtml?: string;
  caption?: string;
  responsive?: boolean;
  generatorCompatible: false;
};

export const YOUTUBE_SIDE_BY_SIDE_CSS = `.videos {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.videos iframe,
.videos .video-placeholder {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 0;
}

@media (max-width: 700px) {
  .videos {
    grid-template-columns: 1fr;
  }
}`;

export const YOUTUBE_SIDE_BY_SIDE_HTML = `<div class="videos">
  <iframe
    src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"
    title="First demonstration video"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen
  ></iframe>
  <iframe
    src="https://www.youtube-nocookie.com/embed/jNQXAC9IVRw"
    title="Second demonstration video"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen
  ></iframe>
</div>`;

export const YOUTUBE_SIDE_BY_SIDE_PREVIEW_HTML = `<div class="videos">
  <div class="video-placeholder" role="img" aria-label="First demonstration video placeholder">
    <span>Video 1</span>
    <small>Preview placeholder</small>
  </div>
  <div class="video-placeholder" role="img" aria-label="Second demonstration video placeholder">
    <span>Video 2</span>
    <small>Preview placeholder</small>
  </div>
</div>`;

export const YOUTUBE_PREVIEW_CHROME = `body{margin:16px;font-family:ui-sans-serif,system-ui,sans-serif;color:#171719;background:#fff}
.video-placeholder{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border-radius:8px;background:#18181b;color:#fafafa;font:600 14px/1.4 ui-sans-serif,system-ui,sans-serif}
.video-placeholder small{font-weight:500;color:#a1a1aa;font-size:12px}`;

export const COLGROUP_EXAMPLE_HTML = `<table>
  <caption>Column widths with colgroup</caption>
  <colgroup>
    <col class="name">
    <col class="category">
    <col class="numeric">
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
      <td>USB-C Hub</td>
      <td>Electronics</td>
      <td>16</td>
    </tr>
  </tbody>
</table>`;

export const COLGROUP_EXAMPLE_CSS = `table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

col.name { width: 40%; }
col.category { width: 35%; }
col.numeric { width: 25%; }

th, td {
  border: 1px solid #e2e4e9;
  padding: 10px 12px;
  text-align: left;
}

th {
  background: #202124;
  color: #ffffff;
}

td:last-child,
th:last-child {
  text-align: right;
}`;

const structuredExamples: Record<string, () => TableModel> = {
  "sticky-header": createStickyHeaderExample,
  "tag-table": createProductInventoryExample,
  "tag-caption": createProductInventoryExample,
  "tag-tr": createProductInventoryExample,
  "tag-th": createProductInventoryExample,
  "tag-td": createProductInventoryExample,
  "tag-thead": createProductInventoryExample,
  "tag-tbody": createProductInventoryExample,
  "tag-tfoot": createProductInventoryExample,
  "product-inventory": createProductInventoryExample,
  "languages-table": createLanguagesExample,
};

const handAuthoredExamples: Record<string, HandAuthoredExample> = {
  "tag-colgroup": {
    id: "tag-colgroup",
    title: "Column group",
    html: COLGROUP_EXAMPLE_HTML,
    css: COLGROUP_EXAMPLE_CSS,
    generatorCompatible: false,
  },
  "tag-col": {
    id: "tag-col",
    title: "Column",
    html: COLGROUP_EXAMPLE_HTML,
    css: COLGROUP_EXAMPLE_CSS,
    generatorCompatible: false,
  },
  "colgroup-widths": {
    id: "colgroup-widths",
    title: "Column widths",
    html: COLGROUP_EXAMPLE_HTML,
    css: COLGROUP_EXAMPLE_CSS,
    generatorCompatible: false,
  },
  "youtube-side-by-side": {
    id: "youtube-side-by-side",
    title: "Two videos side by side",
    html: YOUTUBE_SIDE_BY_SIDE_HTML,
    css: YOUTUBE_SIDE_BY_SIDE_CSS,
    previewHtml: YOUTUBE_SIDE_BY_SIDE_PREVIEW_HTML,
    caption:
      "The live preview uses local placeholders so the article does not load third-party video. Copy the HTML tab for the YouTube embed markup.",
    responsive: true,
    generatorCompatible: false,
  },
};

export function getExampleTable(id: string): TableModel | null {
  return structuredExamples[id]?.() ?? null;
}

export function getHandAuthoredExample(id: string): HandAuthoredExample | null {
  return handAuthoredExamples[id] ?? null;
}

export function isGeneratorCompatibleExample(id: string): boolean {
  return Boolean(structuredExamples[id]);
}
