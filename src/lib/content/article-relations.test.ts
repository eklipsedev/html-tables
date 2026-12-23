import { describe, expect, it } from "vitest";
import { articles } from "./fixtures";
import { adjacentArticles, relatedArticles } from "./article-relations";
import { resolveArticleCta } from "./article-taxonomy";

describe("article relations", () => {
  it("does not duplicate the excerpt as the first fixture paragraph", () => {
    for (const article of articles) {
      const first = article.body[0];
      if (first?.type === "paragraph") {
        expect(first.text).not.toBe(article.description);
      }
    }
  });

  it("prefers the same category for previous and next guides", () => {
    const current = articles.find((item) => item.slug === "html-table-borders")!;
    const { previous, next } = adjacentArticles(current, articles);
    expect(previous?.category?.slug).toBe("table-styling");
    expect(previous?.slug).not.toBe(current.slug);
    expect(next).toBeNull();
  });

  it("filters related articles without duplicating prev/next when alternatives exist", () => {
    const current = articles.find((item) => item.slug === "how-to-put-two-youtube-videos-side-by-side-in-html")!;
    const { previous, next } = adjacentArticles(current, articles);
    const related = relatedArticles(current, articles, {
      exclude: [previous?.slug ?? "", next?.slug ?? ""].filter(Boolean),
    });
    expect(related.map((item) => item.slug)).not.toContain(current.slug);
    expect(related.length).toBeGreaterThan(0);
    expect(related.length).toBeLessThanOrEqual(3);
    const overlap = related.filter((item) => item.slug === previous?.slug || item.slug === next?.slug);
    expect(overlap.length).toBeLessThan(related.length);
  });

  it("uses category CTA fallbacks and explicit overrides", () => {
    const youtube = articles.find((item) => item.slug.includes("youtube"))!;
    expect(resolveArticleCta(youtube).primaryHref).toBe("/blog");
    expect(
      resolveArticleCta({
        category: { slug: "getting-started", title: "Getting started" },
        cta: { heading: "Custom", primaryLabel: "Go", primaryHref: "/#generator" },
      }).heading,
    ).toBe("Custom");
  });
});
