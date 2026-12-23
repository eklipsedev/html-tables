import { describe, expect, it } from "vitest";
import { articles } from "./content/fixtures";
import { articlePlainText, readingTimeFromText, readingTimeMinutes } from "./reading-time";
import type { Article } from "./content/types";

function article(partial: Partial<Article> & Pick<Article, "title">): Article {
  return {
    slug: "test",
    description: "",
    author: "Test",
    publishedAt: "2026-01-01",
    updatedAt: "2026-01-01",
    body: [],
    ...partial,
  };
}

describe("reading time", () => {
  it("returns at least one minute for short nonempty articles", () => {
    expect(readingTimeFromText("HTML tables are useful.")).toBe(1);
  });

  it("uses the full portable text body instead of the excerpt", () => {
    const longBody = Array.from({ length: 500 }, (_, index) => `word${index}`).join(" ");
    const doc = article({
      title: "Guide",
      description: "A short excerpt.",
      portableBody: [
        {
          _type: "block",
          children: [{ _type: "span", text: longBody }],
        },
        { _type: "codeBlock", code: "table { border-collapse: collapse; }" },
      ],
    });
    expect(articlePlainText(doc)).toContain("word42");
    expect(articlePlainText(doc)).toContain("border-collapse");
    expect(readingTimeMinutes(doc)).toBeGreaterThan(1);
  });

  it("counts headings, lists, and nested custom blocks", () => {
    const text = articlePlainText(
      article({
        title: "Nested",
        portableBody: [
          { _type: "block", style: "h2", children: [{ _type: "span", text: "Semantic markup" }] },
          { _type: "block", listItem: "bullet", children: [{ _type: "span", text: "Use thead for labels." }] },
          { _type: "interactiveExample", title: "Inventory preview" },
        ],
      }),
    );
    expect(text).toContain("Semantic markup");
    expect(text).toContain("Use thead for labels.");
    expect(text).toContain("Inventory preview");
  });

  it("reports one minute for short development fixtures instead of inflating them", () => {
    const sticky = articles.find((item) => item.slug.includes("sticky"));
    expect(sticky).toBeTruthy();
    expect(readingTimeMinutes(sticky!)).toBe(1);
  });

  it("counts medium and long bodies at about 225 words per minute", () => {
    const medium = Array.from({ length: 450 }, (_, index) => `word${index}`).join(" ");
    const long = Array.from({ length: 900 }, (_, index) => `word${index}`).join(" ");
    expect(readingTimeFromText(medium)).toBe(2);
    expect(readingTimeFromText(long)).toBe(4);
  });

  it("handles nested callout text", () => {
    const text = articlePlainText(
      article({
        title: "Nested",
        portableBody: [{ _type: "callout", body: [{ _type: "block", children: [{ _type: "span", text: "Keep headers sticky." }] }] }],
      }),
    );
    expect(text).toContain("Keep headers sticky.");
  });
});
