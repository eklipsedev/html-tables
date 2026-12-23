import { describe, expect, it } from "vitest";
import { createDefaultTable, createSampleTable } from "./defaults";
import { hasMeaningfulTableContent } from "./empty-table";
import { setCaption, setCellContent } from "./mutations";

describe("hasMeaningfulTableContent", () => {
  it("treats a new blank table as empty", () => {
    expect(hasMeaningfulTableContent(createDefaultTable())).toBe(false);
  });

  it("treats the demonstration table as populated", () => {
    expect(hasMeaningfulTableContent(createSampleTable())).toBe(true);
  });

  it("ignores the default caption and placeholder headers", () => {
    const table = setCaption(createDefaultTable(), "  Table 1  ");
    expect(hasMeaningfulTableContent(table)).toBe(false);
  });

  it("detects a custom caption", () => {
    expect(hasMeaningfulTableContent(setCaption(createDefaultTable(), "Inventory"))).toBe(true);
  });

  it("detects user-entered cell text", () => {
    const table = createDefaultTable();
    const row = table.rows[1]!;
    const cell = row.cells[0]!;
    expect(hasMeaningfulTableContent(setCellContent(table, row.id, cell.id, { text: "Ada" }))).toBe(true);
  });

  it("ignores whitespace-only cells", () => {
    const table = createDefaultTable();
    const row = table.rows[1]!;
    const cell = row.cells[0]!;
    expect(hasMeaningfulTableContent(setCellContent(table, row.id, cell.id, { text: "   " }))).toBe(false);
  });
});
