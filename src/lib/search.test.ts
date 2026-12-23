import { describe, expect, it } from "vitest";
import { getSearchIndex, searchItems } from "./search";

describe("search", () => {
  it("finds converters and reference pages", () => {
    const index = getSearchIndex();
    expect(searchItems("csv", index)[0]?.href).toBe("/convert/csv-to-html-table");
    expect(searchItems("rowspan", index).some((item) => item.href === "/attributes/rowspan")).toBe(true);
    expect(searchItems("", index).length).toBeGreaterThan(0);
  });
});
