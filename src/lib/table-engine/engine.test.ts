import { describe, expect, it } from "vitest";
import { parseClipboardText } from "./clipboard";
import { generateCss } from "./css";
import { applyGridToTable, exportCsv, parseCsv, parseImportedText } from "./csv";
import { createDefaultTable, createSampleTable } from "./defaults";
import { escapeHtml } from "./escape";
import { createHistory, pushHistory, redoHistory, undoHistory } from "./history";
import { generateHtml } from "./html";
import { exportJson, parseJsonTable } from "./json";
import { generateJsx } from "./jsx";
import { exportMarkdown, parseMarkdownTable } from "./markdown";
import { generateOutput } from "./index";
import { applyPreset } from "./presets";
import {
  addColumn,
  addRow,
  pasteGrid,
  shouldReplacePristineDemonstration,
  removeColumn,
  removeRow,
  setCellContent,
  setHeaderColumn,
} from "./mutations";
import { restoreTable, serializeTable } from "./serialize";
import { isSafeHref, isValidClassName } from "./validate";

describe("sample table", () => {
  it("is separate from the blank default table", () => {
    const sample = createSampleTable();
    const blank = createDefaultTable();
    expect(sample.caption).toBe("Product inventory");
    expect(blank.caption).toBe("Table 1");
    expect(sample.rows[1]?.cells[0]?.content.text).toBe("Keyboard");
    expect(blank.rows[1]?.cells[0]?.content.text).toBe("");
  });
});

describe("table mutations", () => {
  it("adds and removes rows while preserving remaining data", () => {
    let table = createDefaultTable();
    const firstBody = table.rows[1]!;
    table = setCellContent(table, firstBody.id, firstBody.cells[0]!.id, { text: "Apple" });
    table = addRow(table);
    expect(table.rows).toHaveLength(6);
    table = removeRow(table, table.rows[5]!.id);
    expect(table.rows).toHaveLength(5);
    expect(table.rows[1]?.cells[0]?.content.text).toBe("Apple");
  });

  it("adds and removes columns while preserving remaining data", () => {
    let table = createDefaultTable();
    const header = table.rows[0]!;
    table = setCellContent(table, header.id, header.cells[0]!.id, { text: "Product" });
    table = addColumn(table);
    expect(table.columns).toHaveLength(5);
    expect(table.rows.every((row) => row.cells.length === 5)).toBe(true);
    table = removeColumn(table, table.columns[4]!.id);
    expect(table.columns).toHaveLength(4);
    expect(table.rows[0]?.cells[0]?.content.text).toBe("Product");
  });
});

describe("csv and clipboard", () => {
  it("parses quoted CSV values and multiline fields", () => {
    const result = parseCsv('"Hello, world",2\n"Line\nbreak",3');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.rows[0]).toEqual(["Hello, world", "2"]);
    expect(result.rows[1]?.[0]).toBe("Line\nbreak");
  });

  it("parses tab-separated spreadsheet paste including empty cells and unicode", () => {
    const parsed = parseClipboardText("Product\tPrice\tStock\nApple\t2.99\t12\nOrange\t\t20\nCafé\t3.49\t8");
    expect(parsed.kind).toBe("grid");
    if (parsed.kind !== "grid") return;
    expect(parsed.cells).toEqual([
      ["Product", "Price", "Stock"],
      ["Apple", "2.99", "12"],
      ["Orange", "", "20"],
      ["Café", "3.49", "8"],
    ]);
  });

  it("imports tab-separated spreadsheet text without treating it as CSV", () => {
    const result = parseImportedText("Product\tPrice\tStock\nApple\t2.99\t12");
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.rows[0]).toEqual(["Product", "Price", "Stock"]);
    expect(result.rows[1]).toEqual(["Apple", "2.99", "12"]);
  });

  it("rejects oversized clipboard grids", () => {
    const huge = Array.from({ length: 501 }, (_, index) => `Row ${index}\tValue`).join("\n");
    const parsed = parseClipboardText(huge);
    expect(parsed.kind).toBe("too-large");
  });

  it("exports CSV with escaping and formula protection", () => {
    let table = createDefaultTable();
    const cell = table.rows[1]!.cells[0]!;
    table = setCellContent(table, table.rows[1]!.id, cell.id, { text: "=SUM(A1)" });
    table = setCellContent(table, table.rows[1]!.id, table.rows[1]!.cells[1]!.id, { text: 'Say "hi"' });
    const csv = exportCsv(table);
    expect(csv).toContain("'=SUM(A1)");
    expect(csv).toContain('"Say ""hi"""');
  });
});

describe("html and css generation", () => {
  it("escapes HTML and rejects unsafe links", () => {
    expect(escapeHtml(`<script>alert("x")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;",
    );
    expect(isSafeHref("javascript:alert(1)")).toBe(false);
    expect(isSafeHref("https://www.htmltables.io/")).toBe(true);
  });

  it("validates CSS class names", () => {
    expect(isValidClassName("table_component")).toBe(true);
    expect(isValidClassName("123table")).toBe(false);
    expect(isValidClassName("table component")).toBe(false);
  });

  it("generates semantic HTML with header scopes", () => {
    let table = createDefaultTable();
    table = setHeaderColumn(table, true);
    const html = generateHtml(table);
    expect(html).toContain("<caption>Table 1</caption>");
    expect(html).toContain('<th scope="col">Header 1</th>');
    expect(html).toContain('<th scope="row">');
    expect(html).not.toContain("contenteditable");
    expect(html).not.toContain("Made with");
  });

  it("scopes generated CSS to the table class", () => {
    const table = createDefaultTable();
    const css = generateCss(table);
    expect(css).toContain(".table_component table");
    expect(css).toContain("background-color: #eceff1");
    expect(css).not.toContain("body {");
  });
});

describe("markdown, json, and jsx", () => {
  it("parses a Markdown table including escaped pipes", () => {
    const result = parseMarkdownTable("| Name | Note |\n| --- | --- |\n| Ada | uses \\| pipes |");
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.rows[0]).toEqual(["Name", "Note"]);
    expect(result.rows[1]).toEqual(["Ada", "uses | pipes"]);
  });

  it("imports Markdown and JSON through the shared parser", () => {
    const markdown = parseImportedText("| Product | Price |\n| --- | --- |\n| Apple | 2.99 |");
    expect(markdown.ok).toBe(true);
    if (markdown.ok) expect(markdown.rows[1]).toEqual(["Apple", "2.99"]);

    const json = parseImportedText('[{"Name":"Ada","Role":"Engineer"}]');
    expect(json.ok).toBe(true);
    if (json.ok) {
      expect(json.rows[0]).toEqual(["Name", "Role"]);
      expect(json.rows[1]).toEqual(["Ada", "Engineer"]);
    }
  });

  it("parses JSON arrays and exports objects when a header row exists", () => {
    const parsed = parseJsonTable('[["Name","Role"],["Ada","Engineer"]]');
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.rows).toHaveLength(2);

    const table = createDefaultTable();
    table.rows[0]!.cells[0]!.content.text = "Name";
    table.rows[0]!.cells[1]!.content.text = "Role";
    table.rows[1]!.cells[0]!.content.text = "Ada";
    table.rows[1]!.cells[1]!.content.text = "Engineer";
    expect(exportJson(table)).toContain('"Name": "Ada"');
    expect(exportMarkdown(table)).toContain("| Name | Role |");
  });

  it("exports JSX with className and escaped text", () => {
    const table = createDefaultTable();
    table.rows[1]!.cells[0]!.content.text = `<b>"x"</b>`;
    const jsx = generateJsx(table);
    expect(jsx).toContain('className="table_component"');
    expect(jsx).toContain(`{${JSON.stringify(`<b>"x"</b>`)}}`);
    expect(generateOutput(table).jsx).toBe(jsx);
  });
});

describe("history and serialization", () => {
  it("undoes and redoes table changes", () => {
    const start = createDefaultTable();
    let history = createHistory(start);
    const edited = setCellContent(start, start.rows[1]!.id, start.rows[1]!.cells[0]!.id, { text: "Saved" });
    history = pushHistory(history, edited);
    expect(history.present.rows[1]?.cells[0]?.content.text).toBe("Saved");
    history = undoHistory(history);
    expect(history.present.rows[1]?.cells[0]?.content.text).toBe("");
    history = redoHistory(history);
    expect(history.present.rows[1]?.cells[0]?.content.text).toBe("Saved");
  });

  it("serializes and restores a table", () => {
    const table = createDefaultTable();
    const restored = restoreTable(serializeTable(table));
    expect(restored?.caption).toBe("Table 1");
    expect(restored?.rows).toHaveLength(5);
    expect(restoreTable("{bad")).toBeNull();
  });

  it("applies the modern preset without changing cell data", () => {
    const sample = createSampleTable();
    const first = sample.rows[1]?.cells[0]?.content.text;
    const next = applyPreset(sample, "modern");
    expect(next.rows[1]?.cells[0]?.content.text).toBe(first);
    expect(next.styles.headerBackground).toBe("#f4f4f5");
    expect(next.styles.borderCollapse).toBe("separate");
    expect(generateCss(next)).toContain("border-radius");
  });

  it("expands the table when pasting a larger grid", () => {
    const table = createDefaultTable();
    const next = pasteGrid(table, 0, 0, [
      ["Product", "Price", "Stock"],
      ["Apple", "2.99", "12"],
      ["Orange", "3.49", "20"],
    ]);
    expect(next.columns.length).toBeGreaterThanOrEqual(3);
    expect(next.rows[0]?.cells[0]?.content.text).toBe("Product");
    expect(next.rows[2]?.cells[2]?.content.text).toBe("20");
  });

  it("replaces a pristine demonstration table instead of leaving leftover sample columns", () => {
    const sample = createSampleTable();
    const grid = [
      ["SKU", "Name", "Price"],
      ["001", "A & B", "$2"],
      ["002", "C < D", "$3"],
    ];
    expect(shouldReplacePristineDemonstration(sample, 0, 0, grid)).toBe(true);
    const next = applyGridToTable(sample, grid, { firstRowIsHeader: true, caption: "" });
    expect(next.columns).toHaveLength(3);
    expect(next.rows).toHaveLength(3);
    expect(next.caption).toBe("");
    expect(next.rows[1]?.cells[1]?.content.text).toBe("A & B");
    expect(next.rows.some((row) => row.cells.some((cell) => cell.content.text === "Keyboard"))).toBe(false);
    expect(next.sourceKind).toBe("imported");
  });

  it("keeps surrounding data when the table is already user-edited", () => {
    const edited = { ...createSampleTable(), sourceKind: "user" as const };
    expect(shouldReplacePristineDemonstration(edited, 0, 0, [["A", "B"], ["1", "2"]])).toBe(false);
    const next = pasteGrid(edited, 0, 0, [
      ["SKU", "Name", "Price"],
      ["001", "A & B", "$2"],
    ]);
    expect(next.columns).toHaveLength(4);
    expect(next.rows[0]?.cells[3]?.content.text).toBe("Stock");
  });

  it("strips a UTF-8 BOM from CSV imports", () => {
    const result = parseCsv("\uFEFFProduct,Price\nKeyboard,129");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.rows[0]?.[0]).toBe("Product");
  });
});
