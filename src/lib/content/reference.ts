import type { ConverterDoc, FaqDoc, ReferenceDoc } from "./types";
import { getHtmlTag, htmlTags } from "./tag-docs";

export { getHtmlTag, htmlTags };
export type { ReferenceDoc };

export const htmlAttributes: ReferenceDoc[] = [
  {
    slug: "rowspan",
    title: "HTML rowspan attribute",
    description: "rowspan makes a td or th cell span multiple rows.",
    body: [
      { type: "paragraph", text: "Set rowspan to the number of rows the cell should cover. Later rows in that span omit the covered cell. Use it for grouped labels, not as a layout hack." },
      { type: "code", language: "html", code: `<td rowspan="2">Ada</td>` },
      { type: "paragraph", text: "colspan spans columns. rowspan spans rows. Combining both is valid, but keep the grid easy to follow." },
    ],
  },
  {
    slug: "colspan",
    title: "HTML colspan attribute",
    description: "colspan makes a td or th cell span multiple columns.",
    body: [
      { type: "paragraph", text: "Set colspan to the number of columns the cell should cover. The rest of the row should contain fewer cells so the total still matches the table width." },
      { type: "code", language: "html", code: `<th colspan="2">Contact</th>` },
    ],
  },
];

export const cssProperties: ReferenceDoc[] = [
  {
    slug: "background-color",
    title: "CSS background-color for tables",
    description: "background-color sets the background of a table, row, or cell.",
    body: [
      { type: "paragraph", text: "Apply background-color to th for a header band, to td for body cells, or to tr:nth-child(even) for stripes. Cell backgrounds usually win over a table background." },
      { type: "code", language: "css", code: `th { background-color: #eceff1; }` },
    ],
  },
  {
    slug: "font-size",
    title: "CSS font-size for tables",
    description: "font-size controls the text size inside table cells.",
    body: [
      { type: "paragraph", text: "Set font-size on the table or its cells. Keep body text large enough to read, and avoid shrinking type just to fit more columns on a phone. Prefer horizontal scrolling for wide tables." },
      { type: "code", language: "css", code: `table { font-size: 14px; }` },
    ],
  },
  {
    slug: "vertical-align",
    title: "CSS vertical-align for tables",
    description: "vertical-align positions cell content at the top, middle, or bottom.",
    body: [
      { type: "paragraph", text: "Table cells default to middle alignment in many browsers. Use top when a row contains mixed content lengths, such as a short label next to a paragraph." },
      { type: "code", language: "css", code: `td { vertical-align: top; }` },
    ],
  },
  {
    slug: "white-space",
    title: "CSS white-space for tables",
    description: "white-space controls wrapping and preserved spaces inside cells.",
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

export const converters: ConverterDoc[] = [
  {
    slug: "csv-to-html-table",
    title: "CSV to HTML Table",
    description: "Upload a CSV or paste spreadsheet data and export a semantic HTML table.",
    intro: "Import a CSV in the browser. Nothing is uploaded to a server. The first row can become the header, and the filename can become the caption.",
    steps: [
      "Open Import and upload a CSV, or paste comma-separated text.",
      "Confirm the preview, then replace the current table.",
      "Adjust styles, copy the HTML and CSS, and paste them into your site.",
    ],
    notes: [
      "Quoted commas and line breaks are parsed correctly.",
      "Files stay on your device. The limit is 1 MB, 500 rows, and 50 columns.",
    ],
  },
  {
    slug: "excel-to-html-table",
    title: "Excel to HTML Table",
    description: "Convert Excel data to an HTML table by pasting cells or importing a CSV.",
    intro: "Copy a range from Excel and paste it into the table, or export the sheet as CSV and import that file. Native .xlsx upload is not part of this build.",
    steps: [
      "In Excel, select the cells and copy them, or save the sheet as CSV.",
      "Paste into the generator, or import the CSV file.",
      "Style the table and copy the exported code.",
    ],
    notes: [
      "Pasting preserves the rectangular selection, including empty cells.",
      "CSV export from Excel drops bold, italic, and links. Reapply formatting in the generator if needed.",
    ],
  },
  {
    slug: "google-sheets-to-html-table",
    title: "Google Sheets to HTML Table",
    description: "Turn a Google Sheets range into an HTML table by pasting or importing CSV.",
    intro: "Copy cells from Google Sheets and paste them into the generator, or download the sheet as CSV. The conversion happens in your browser.",
    steps: [
      "Select the range in Google Sheets and copy it, or use File → Download → CSV.",
      "Paste into the table, or import the CSV.",
      "Edit, style, and copy the HTML.",
    ],
    notes: [
      "Pasting is usually faster than downloading a file.",
      "Shared sheet formatting does not come across. Reapply emphasis in the editor if you need it.",
    ],
  },
  {
    slug: "markdown-to-html-table",
    title: "Markdown to HTML Table",
    description: "Paste a Markdown table and convert it into HTML.",
    intro: "Paste a pipe table into Import. The header row and separator line are detected automatically.",
    steps: [
      "Copy a Markdown table, including the header and --- separator.",
      "Open Import and paste the Markdown.",
      "Confirm the preview and export HTML.",
    ],
    notes: ["Escaped pipes inside cells are supported when they are written as \\|."],
  },
  {
    slug: "json-to-html-table",
    title: "JSON to HTML Table",
    description: "Convert JSON rows or objects into an HTML table.",
    intro: "Paste JSON as an array of arrays, an array of objects, or an object with columns and rows.",
    steps: [
      "Copy JSON that represents rows of data.",
      "Open Import and paste the JSON.",
      "Confirm the preview and export HTML.",
    ],
    notes: ["Object keys become header cells when the JSON is an array of objects."],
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
