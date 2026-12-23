import { describe, expect, it } from "vitest";
import {
  activeTocSectionId,
  applyTocLabels,
  groupTocSections,
  portableHeadings,
  shouldShowArticleToc,
} from "./article-toc";

describe("article table of contents", () => {
  it("keeps stable unique slugs and optional shorter labels", () => {
    const headings = portableHeadings([
      {
        _type: "block",
        style: "h2",
        tocLabel: "Add a table and caption",
        children: [{ _type: "span", text: "Step 1: Add a table element along with the caption element to add a title" }],
      },
      { _type: "block", style: "h2", children: [{ _type: "span", text: "Styling tables with CSS" }] },
    ]);
    expect(headings[0]?.label).toBe("Add a table and caption");
    expect(headings[0]?.text).toContain("Step 1");
    expect(headings[1]?.label).toBe("Styling tables with CSS");
    expect(
      applyTocLabels(headings, [{ heading: "Styling tables with CSS", label: "CSS" }])[1]?.label,
    ).toBe("CSS");
  });

  it("excludes empty headings and h4 headings", () => {
    const headings = portableHeadings([
      { _type: "block", style: "h2", children: [{ _type: "span", text: "   " }] },
      { _type: "block", style: "h4", children: [{ _type: "span", text: "Hidden" }] },
      { _type: "block", style: "h2", children: [{ _type: "span", text: "Visible" }] },
    ]);
    expect(headings.map((item) => item.text)).toEqual(["Visible"]);
  });

  it("hides a table of contents for fewer than three sections", () => {
    const headings = portableHeadings([
      { _type: "block", style: "h2", children: [{ _type: "span", text: "Only heading" }] },
      { _type: "block", style: "h3", children: [{ _type: "span", text: "Nested" }] },
    ]);
    expect(shouldShowArticleToc(headings, 3)).toBe(false);
  });

  it("groups h3 headings under the active h2", () => {
    const headings = portableHeadings([
      { _type: "block", style: "h2", children: [{ _type: "span", text: "HTML" }] },
      { _type: "block", style: "h3", children: [{ _type: "span", text: "Iframes" }] },
      { _type: "block", style: "h2", children: [{ _type: "span", text: "CSS" }] },
      { _type: "block", style: "h3", children: [{ _type: "span", text: "Grid" }] },
    ]);
    const sections = groupTocSections(headings);
    expect(sections).toHaveLength(2);
    expect(sections[0]?.children.map((item) => item.text)).toEqual(["Iframes"]);
    expect(activeTocSectionId(headings, "iframes")).toBe("html");
    expect(shouldShowArticleToc(headings, 2)).toBe(true);
  });
});
