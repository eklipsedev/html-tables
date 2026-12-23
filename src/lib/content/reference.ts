import type { ConverterDoc, FaqDoc, ReferenceDoc } from "./types";
import { getHtmlTag, htmlTags } from "./tag-docs";

export { getHtmlTag, htmlTags };
export type { ReferenceDoc };

export const htmlAttributes: ReferenceDoc[] = [
  {
    slug: "rowspan",
    title: "HTML rowspan attribute",
    description: "rowspan makes a td or th cell span multiple rows so grouped labels stay aligned with the data they describe.",
    body: [
      { type: "paragraph", text: "Set rowspan to the number of rows the cell should cover. Later rows in that span omit the covered cell. Use it for grouped labels, not as a layout hack." },
      { type: "paragraph", text: "Syntax for a single cell looks like this:" },
      { type: "code", language: "html", code: `<td rowspan="2">Ada</td>` },
      { type: "paragraph", text: "The same attribute is easier to judge in a complete table. The name cell covers two rows, so the second row contains only the remaining cells." },
      { type: "code", language: "html", filename: "rowspan.html", code: `<table>
  <caption>Team roster</caption>
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Role</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="2">Ada</td>
      <td>Engineer</td>
    </tr>
    <tr>
      <td>Maintainer</td>
    </tr>
  </tbody>
</table>` },
      { type: "paragraph", text: "colspan spans columns. rowspan spans rows. Combining both is valid, but keep the grid easy to follow." },
      { type: "callout", tone: "note", text: "The HTML Tables generator can copy tables that already contain rowspan, but it does not yet provide a merged-cell editor. Write or paste rowspan in HTML if you need spanning cells." },
    ],
  },
  {
    slug: "colspan",
    title: "HTML colspan attribute",
    description: "colspan makes a td or th cell span multiple columns, which is useful for grouped headers without breaking the table grid.",
    body: [
      { type: "paragraph", text: "Set colspan to the number of columns the cell should cover. The rest of the row should contain fewer cells so the total still matches the table width." },
      { type: "code", language: "html", code: `<th colspan="2">Contact</th>` },
      { type: "paragraph", text: "In a complete table, a header can span two columns while the next row returns to one cell per column." },
      { type: "code", language: "html", filename: "colspan.html", code: `<table>
  <caption>Contact details</caption>
  <thead>
    <tr>
      <th scope="col" colspan="2">Contact</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Email</th>
      <td>ada@example.com</td>
    </tr>
  </tbody>
</table>` },
      { type: "callout", tone: "note", text: "The generator does not currently include a visual control for creating colspan cells. Export still preserves spans that already exist in the table model." },
    ],
  },
];

export const cssProperties: ReferenceDoc[] = [
  {
    slug: "background-color",
    title: "CSS background-color for tables",
    description: "background-color sets the background of a table, row, or cell so headers, stripes, and highlights stay easy to scan.",
    body: [
      { type: "paragraph", text: "Apply background-color to th for a header band, to td for body cells, or to tr:nth-child(even) for stripes. Cell backgrounds usually win over a table background." },
      { type: "code", language: "css", code: `th { background-color: #eceff1; }` },
    ],
  },
  {
    slug: "font-size",
    title: "CSS font-size for tables",
    description: "font-size controls the text size inside table cells so dense spreadsheets stay readable without shrinking type too far.",
    body: [
      { type: "paragraph", text: "Set font-size on the table or its cells. Keep body text large enough to read, and avoid shrinking type just to fit more columns on a phone. Prefer horizontal scrolling for wide tables." },
      { type: "code", language: "css", code: `table { font-size: 14px; }` },
    ],
  },
  {
    slug: "vertical-align",
    title: "CSS vertical-align for tables",
    description: "vertical-align positions cell content at the top, middle, or bottom, which helps when a row mixes short labels and longer text.",
    body: [
      { type: "paragraph", text: "Table cells default to middle alignment in many browsers. Use top when a row contains mixed content lengths, such as a short label next to a paragraph." },
      { type: "code", language: "css", code: `td { vertical-align: top; }` },
    ],
  },
  {
    slug: "white-space",
    title: "CSS white-space for tables",
    description: "white-space controls wrapping and preserved spaces inside cells, which is useful for prices, dates, and code-like values.",
    body: [
      { type: "paragraph", text: "nowrap keeps a value on one line, which is useful for prices and dates. On small screens, pair nowrap with a scrollable wrapper so the table does not overflow the page." },
      { type: "code", language: "css", code: `td { white-space: nowrap; }` },
    ],
  },
];

export const faqs: FaqDoc[] = [
  {
    slug: "is-the-html-table-generator-free",
    question: "Is the HTML table generator free?",
    description: "Yes. HTML Tables is free to use and does not require an account.",
    body: [
      { type: "paragraph", text: "The generator, converters, and reference pages are free. There is no signup, subscription, or account. You can build, style, and export tables in the browser." },
    ],
  },
  {
    slug: "can-i-paste-data-from-excel-or-google-sheets",
    question: "Can I paste data from Excel or Google Sheets?",
    description: "Yes. Copy a range of cells and paste it into the table.",
    body: [
      { type: "paragraph", text: "Select cells in Excel or Google Sheets, copy them, then click a cell in the generator and paste. Rows and columns expand as needed. You can also [import a CSV](/convert/csv-to-html-table)." },
    ],
  },
  {
    slug: "are-my-uploaded-files-stored-anywhere",
    question: "Are my uploaded files stored anywhere?",
    description: "No. CSV files and pasted data are processed in your browser.",
    body: [
      { type: "paragraph", text: "Table editing, CSV import, Markdown, and JSON conversion all run locally. Files are not uploaded to HTML Tables or any other service. If local saving is enabled, the current table is stored only in this browser." },
    ],
  },
  {
    slug: "how-do-i-make-my-html-table-responsive",
    question: "How do I make my HTML table responsive?",
    description: "Enable the responsive wrapper so wide tables scroll instead of overflowing the page.",
    body: [
      {
        type: "paragraph",
        text: "Turn on Responsive overflow in Table settings. The exported markup wraps the table so it can scroll horizontally on small screens. You can also copy the CSS and adjust max-width in your own stylesheet.",
      },
      {
        type: "paragraph",
        text: "Wide tables should stay readable rather than shrinking every column until the text wraps into unusable fragments. On phones, keep numeric columns from wrapping when possible, and let the wrapper scroll. On larger screens, a max-width on the table or its container can keep the layout aligned with the rest of the page. If you paste a very large spreadsheet, confirm the first row is marked as a header so screen readers can announce column names while users scroll.",
      },
    ],
  },
  {
    slug: "can-i-use-generated-tables-in-webflow-or-wordpress",
    question: "Can I use generated tables in Webflow or WordPress?",
    description: "Yes. Paste the exported HTML, and include the CSS where your site allows custom code.",
    body: [
      { type: "paragraph", text: "Copy Combined output and paste it into an embed, HTML block, or custom code field. If your CMS already provides styling, export HTML only and turn off Include CSS." },
    ],
  },
  {
    slug: "can-i-export-html-without-css",
    question: "Can I export HTML without CSS?",
    description: "Yes. Turn off Include CSS before copying or downloading.",
    body: [
      { type: "paragraph", text: "Uncheck Include CSS in the code panel or export options. Combined and HTML output then omit the generated stylesheet so you can style the table yourself." },
    ],
  },
  {
    slug: "will-my-table-be-saved-if-i-close-my-browser",
    question: "Will my table be saved if I close my browser?",
    description: "Yes, if local saving is enabled. The table stays in this browser only.",
    body: [
      { type: "paragraph", text: "By default the current table is stored in local storage so a refresh or a later visit on the same device can restore it. Clearing site data removes it. The table is not synced across devices or stored on a server." },
    ],
  },
  {
    slug: "what-are-html-tables-used-for",
    question: "What are HTML tables used for?",
    description: "HTML tables display tabular data such as prices, schedules, and comparisons.",
    body: [
      { type: "paragraph", text: "Use tables for information that belongs in rows and columns: product lists, financial figures, timetables, and research results. They also still appear in some HTML emails because email clients have uneven CSS support." },
      { type: "paragraph", text: "Do not use tables to lay out a page. CSS Grid and Flexbox are the right tools for layout." },
    ],
  },
  {
    slug: "when-should-you-not-use-html-tables",
    question: "When should you not use HTML tables?",
    description: "Avoid HTML tables for page layout, responsive chrome, and non-tabular content.",
    body: [
      { type: "paragraph", text: "Skip tables when you are arranging a header, sidebar, or card grid. Those are layout problems. Tables used that way are harder to restyle, weaker for accessibility, and more awkward on small screens." },
      { type: "paragraph", text: "If the content is not a data grid, use semantic sections and CSS instead." },
    ],
  },
  {
    slug: "does-anyone-still-use-html-tables",
    question: "Does anyone still use HTML tables?",
    description: "Yes. Tables remain the correct markup for tabular data.",
    body: [
      { type: "paragraph", text: "Tables never stopped being useful for data. What changed is layout: Flexbox and Grid replaced table-based page structure. A well-marked table is still the most direct way to publish a comparison, schedule, or spreadsheet-like list." },
    ],
  },
];

const CSV_PLACEHOLDER = `Product,Price,Stock
Keyboard,129.00,24
Mouse,59.00,48`;

const SPREADSHEET_PLACEHOLDER = `SKU	Name	Price
001	A & B	$2
002	C < D	$3`;

const JSON_PLACEHOLDER = `[
  {
    "product": "Keyboard",
    "price": 129,
    "stock": 24
  }
]`;

const MARKDOWN_PLACEHOLDER = `| Product | Price |
| --- | --- |
| Keyboard | $129 |
| Mouse | $59 |`;

const SAMPLE_HTML = `<table>
  <thead>
    <tr>
      <th scope="col">Product</th>
      <th scope="col">Price</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Keyboard</td>
      <td>$129</td>
    </tr>
  </tbody>
</table>`;

export const converters: ConverterDoc[] = [
  {
    slug: "csv-to-html-table",
    title: "CSV to HTML Table",
    description:
      "Upload a CSV or paste spreadsheet cells and export a semantic HTML table in your browser. Nothing is uploaded to a server.",
    intro:
      "Turn a CSV file into a semantic HTML table in your browser. Quoted commas, empty cells, and the first header row are preserved. Nothing is uploaded to a server.",
    steps: [
      "Open Import and choose Upload CSV, or paste comma-separated text.",
      "Confirm the preview, then replace the current table.",
      "Adjust styles, copy the HTML and CSS, and paste them into your site.",
    ],
    notes: [
      "Quoted commas and line breaks are parsed correctly.",
      "Files stay on your device. The limit is 1 MB, 500 rows, and 50 columns.",
    ],
    importLabel: "Upload CSV",
    importFormat: "csv",
    placeholder: CSV_PLACEHOLDER,
    exampleInput: CSV_PLACEHOLDER,
    exampleHtml: SAMPLE_HTML,
    limitations: [
      "Native spreadsheet formatting such as Excel colors is not imported.",
      "Files larger than 1 MB, 500 rows, or 50 columns are rejected.",
    ],
    troubleshooting: [
      "If columns look shifted, confirm quoted commas use standard CSV quoting.",
      "If the first row is data, turn off First row contains headers before importing.",
    ],
    relatedSlugs: ["excel-to-html-table", "json-to-html-table"],
  },
  {
    slug: "excel-to-html-table",
    title: "Excel to HTML Table",
    description:
      "Convert Excel data to an HTML table by pasting a cell range or importing a CSV export. Native .xlsx files stay on your computer.",
    intro:
      "Copy cells directly from Excel and paste them into the editor, or save your spreadsheet as a CSV file to import it. Native .xlsx files are not uploaded or parsed.",
    steps: [
      "In Excel, select the cells and copy them, or save the sheet as CSV.",
      "Paste into the first cell of the generator, or open Import and choose a CSV file.",
      "Style the table and copy the exported code.",
    ],
    notes: [
      "Pasting preserves the rectangular selection, including empty cells and leading zeros.",
      "CSV export from Excel drops bold, italic, and links. Reapply formatting in the generator if needed.",
    ],
    importLabel: "Paste Excel data",
    importFormat: "spreadsheet",
    placeholder: SPREADSHEET_PLACEHOLDER,
    exampleInput: SPREADSHEET_PLACEHOLDER,
    exampleHtml: SAMPLE_HTML,
    limitations: [
      "This tool does not read .xlsx workbooks, charts, or merged Excel regions.",
      "Formulas are imported as the displayed values you copied, not as Excel formulas.",
    ],
    troubleshooting: [
      "If extra sample rows remain, start from the first cell of an untouched example table so a full paste can replace it.",
      "If numbers lost leading zeros, paste the cells instead of retyping them.",
    ],
    relatedSlugs: ["csv-to-html-table", "google-sheets-to-html-table"],
  },
  {
    slug: "google-sheets-to-html-table",
    title: "Google Sheets to HTML Table",
    description:
      "Turn a Google Sheets range into an HTML table by pasting cells or importing a CSV download. Conversion runs entirely in this browser.",
    intro:
      "Copy a range in Google Sheets and paste it into the generator, or download the sheet as CSV and import that file. Conversion happens in your browser.",
    steps: [
      "Select the range in Google Sheets and copy it, or use File → Download → CSV.",
      "Paste into the table, or import the CSV.",
      "Edit, style, and copy the HTML.",
    ],
    notes: [
      "Pasting is usually faster than downloading a file.",
      "Shared sheet formatting does not come across. Reapply emphasis in the editor if you need it.",
    ],
    importLabel: "Paste spreadsheet data",
    importFormat: "spreadsheet",
    placeholder: SPREADSHEET_PLACEHOLDER,
    exampleInput: SPREADSHEET_PLACEHOLDER,
    exampleHtml: SAMPLE_HTML,
    limitations: [
      "The generator does not request clipboard access until you paste.",
      "Google Sheets theme colors and notes are not imported.",
    ],
    troubleshooting: [
      "If paste inserts one cell of tab-separated text, click a table cell first, then paste.",
      "If the sheet is very large, copy a smaller range or export CSV and import that file.",
    ],
    relatedSlugs: ["excel-to-html-table", "csv-to-html-table"],
  },
  {
    slug: "markdown-to-html-table",
    title: "Markdown to HTML Table",
    description:
      "Paste a GitHub-style Markdown pipe table and convert it into semantic HTML, including the header row and alignment separator.",
    intro: "Paste a GitHub-style pipe table into Import. The header row and alignment separator are detected automatically.",
    steps: [
      "Copy a Markdown table, including the header and --- separator.",
      "Open Import Markdown and paste the table.",
      "Confirm the preview and export HTML.",
    ],
    notes: ["Escaped pipes inside cells are supported when they are written as \\|."],
    importLabel: "Import Markdown",
    importFormat: "markdown",
    placeholder: MARKDOWN_PLACEHOLDER,
    exampleInput: MARKDOWN_PLACEHOLDER,
    exampleHtml: SAMPLE_HTML,
    limitations: [
      "Only pipe tables are supported. HTML tables inside Markdown are not parsed as Markdown.",
      "Alignment colons are accepted but exported HTML uses the generator’s alignment settings.",
    ],
    troubleshooting: [
      "If import fails, include the header separator row made of dashes.",
      "Use \\| when a cell needs a literal pipe character.",
    ],
    relatedSlugs: ["csv-to-html-table", "json-to-html-table"],
  },
  {
    slug: "json-to-html-table",
    title: "JSON to HTML Table",
    description:
      "Convert JSON arrays of objects, arrays of arrays, or column/row documents into a semantic HTML table without leaving the browser.",
    intro: "Paste JSON as an array of objects, an array of arrays, or an object with columns and rows. Nested values are stringified.",
    steps: [
      "Copy JSON that represents rows of data.",
      "Open Import JSON and paste the document.",
      "Confirm the preview and export HTML.",
    ],
    notes: ["Object keys become header cells when the JSON is an array of objects."],
    importLabel: "Import JSON",
    importFormat: "json",
    placeholder: JSON_PLACEHOLDER,
    exampleInput: JSON_PLACEHOLDER,
    exampleHtml: SAMPLE_HTML,
    limitations: [
      "Deeply nested objects are flattened to JSON text in a cell.",
      "Invalid JSON is rejected and does not replace the current table.",
    ],
    troubleshooting: [
      "If parsing fails, check for trailing commas and single-quoted keys.",
      "An empty array is rejected because it does not contain table rows.",
    ],
    relatedSlugs: ["csv-to-html-table", "markdown-to-html-table"],
  },
];

export function getHtmlAttribute(slug: string) {
  return htmlAttributes.find((item) => item.slug === slug) ?? null;
}
export function getCssProperty(slug: string) {
  return cssProperties.find((item) => item.slug === slug) ?? null;
}
export function getFaq(slug: string) {
  return faqs.find((item) => item.slug === slug) ?? null;
}
export function getConverter(slug: string) {
  return converters.find((item) => item.slug === slug) ?? null;
}
