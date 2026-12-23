import { describe, expect, it } from "vitest";
import {
  adjacentTags,
  categoryForTag,
  formatTagName,
  getTagCatalog,
  groupTagsByCategory,
  TAG_ORDER,
} from "./tag-catalog";
import { getTagPage, htmlTags, tagPages } from "./tag-docs";

describe("tag catalog", () => {
  it("uses educational order instead of alphabetical order", () => {
    expect(TAG_ORDER[0]).toBe("table");
    expect(TAG_ORDER).toEqual([
      "table",
      "caption",
      "tr",
      "th",
      "td",
      "thead",
      "tbody",
      "tfoot",
      "colgroup",
      "col",
    ]);
    expect([...TAG_ORDER].sort()).not.toEqual(TAG_ORDER);
  });

  it("categorizes published elements and omits empty groups", () => {
    const groups = groupTagsByCategory(htmlTags);
    expect(groups.map((group) => group.category.id)).toEqual(["structure", "rowsAndCells", "sections", "columns"]);
    expect(groups.find((group) => group.category.id === "structure")?.items.map((item) => item.slug)).toEqual([
      "table",
      "caption",
    ]);
    expect(groupTagsByCategory([{ slug: "td" }]).map((group) => group.category.id)).toEqual(["rowsAndCells"]);
  });

  it("formats tag names with angle brackets", () => {
    expect(formatTagName("table")).toBe("<table>");
  });

  it("derives categories from known element names", () => {
    expect(categoryForTag("th")).toBe("rowsAndCells");
    expect(categoryForTag("colgroup")).toBe("columns");
    expect(categoryForTag("unknown")).toBeNull();
  });

  it("builds previous and next navigation from published order", () => {
    expect(adjacentTags("table", htmlTags)).toEqual({ previous: null, next: { slug: "caption" } });
    expect(adjacentTags("col", htmlTags)).toEqual({ previous: { slug: "colgroup" }, next: null });
    expect(adjacentTags("th", htmlTags.filter((item) => item.slug !== "tr"))).toEqual({
      previous: { slug: "caption" },
      next: { slug: "td" },
    });
  });

  it("keeps fixture pages for every catalog tag including optional CMS fields", () => {
    expect(getTagCatalog()).toHaveLength(10);
    expect(tagPages).toHaveLength(10);
    expect(getTagPage("missing")).toBeNull();
    expect(getTagPage("table")?.mistakes.length).toBeGreaterThan(0);
    expect(getTagPage("colgroup")?.generatorCompatible).toBe(false);
  });
});
