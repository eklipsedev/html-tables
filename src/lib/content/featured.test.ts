import { describe, expect, it } from "vitest";
import { articles } from "./fixtures";
import { selectFeaturedArticles, selectTagsLandingGuides } from "./featured";

describe("featured homepage articles", () => {
  it("prefers HTML table guides over unrelated posts", () => {
    const featured = selectFeaturedArticles(articles);
    expect(featured.map((item) => item.slug)).toEqual([
      "beginners-guide-to-html-tables",
      "creating-a-sticky-header-for-html-tables",
      "how-to-merge-cells-in-html-tables",
    ]);
    expect(featured.some((item) => item.slug.includes("javascript"))).toBe(false);
  });

  it("orders tags landing guides with the beginner article first", () => {
    expect(selectTagsLandingGuides(articles).map((item) => item.slug)).toEqual([
      "beginners-guide-to-html-tables",
      "how-to-merge-cells-in-html-tables",
      "creating-a-sticky-header-for-html-tables",
    ]);
  });

  it("uses an ordered CMS list when provided", () => {
    const featured = selectFeaturedArticles(articles, [articles[0]!]);
    expect(featured).toHaveLength(1);
    expect(featured[0]?.slug).toBe(articles[0]?.slug);
  });
});
