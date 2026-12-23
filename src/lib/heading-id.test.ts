import { describe, expect, it } from "vitest";
import { portableHeadings } from "@/components/article/portable-text";
import { uniqueHeadingId } from "./heading-id";

describe("heading ids and table of contents", () => {
  it("keeps stable unique slugs", () => {
    const used = new Set<string>();
    expect(uniqueHeadingId("Use layout CSS, not a table", used)).toBe("use-layout-css-not-a-table");
    expect(uniqueHeadingId("Use layout CSS, not a table", used)).toBe("use-layout-css-not-a-table-2");
  });

  it("hides a table of contents for a single heading", () => {
    const headings = portableHeadings([
      { _type: "block", style: "h2", children: [{ _type: "span", text: "Only heading" }] },
    ]);
    expect(headings).toHaveLength(1);
    expect(headings.length >= 2).toBe(false);
  });

  it("includes nested h3 headings", () => {
    const headings = portableHeadings([
      { _type: "block", style: "h2", children: [{ _type: "span", text: "HTML" }] },
      { _type: "block", style: "h3", children: [{ _type: "span", text: "Iframes" }] },
    ]);
    expect(headings.map((item) => item.level)).toEqual([2, 3]);
  });
});
