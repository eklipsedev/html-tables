import { describe, expect, it } from "vitest";
import { articles } from "./content/fixtures";
import {
  assertSearchDestinationsExist,
  buildSearchIndex,
  getStaticSearchIndex,
  searchItems,
} from "./search";

describe("search", () => {
  it("finds converters and reference pages", () => {
    const index = getStaticSearchIndex();
    expect(searchItems("csv", index)[0]?.href).toBe("/convert/csv-to-html-table");
    expect(searchItems("rowspan", index).some((item) => item.href === "/attributes/rowspan")).toBe(true);
    expect(searchItems("", index).length).toBeGreaterThan(0);
  });

  it("only indexes articles that were provided as published destinations", () => {
    const empty = buildSearchIndex([]);
    expect(empty.some((item) => item.href.startsWith("/blog/"))).toBe(false);
    expect(searchItems("sticky header", empty).some((item) => item.href.includes("sticky"))).toBe(false);

    const published = articles.slice(0, 1);
    const index = buildSearchIndex(published);
    expect(index.some((item) => item.href === `/blog/${published[0]!.slug}`)).toBe(true);

    const available = new Set(index.map((item) => item.href));
    expect(assertSearchDestinationsExist(index, available)).toEqual([]);
  });
});
