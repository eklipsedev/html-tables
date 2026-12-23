import { describe, expect, it } from "vitest";
import type { Article } from "./content/types";
import {
  clipMetaDescription,
  combineMetaDescription,
  createMetadata,
  metadataFromArticle,
  sitemapDate,
  tagMetaDescription,
} from "./seo";

const article = {
  slug: "html-table-borders",
  title: "HTML Table Borders",
  description: "A practical look at table borders.",
  author: "Josh Hartman",
  publishedAt: "2024-05-01T00:00:00.000Z",
  updatedAt: "2024-06-01T00:00:00.000Z",
  body: [],
} as Article;

describe("clipMetaDescription", () => {
  it("keeps short copy unchanged", () => {
    expect(clipMetaDescription("Short description.")).toBe("Short description.");
  });

  it("trims long copy on a word boundary", () => {
    const long = "The table element represents tabular data arranged in rows and columns. ".repeat(4);
    const clipped = clipMetaDescription(long, 80);
    expect(clipped.endsWith("…")).toBe(true);
    expect(clipped.length).toBeLessThanOrEqual(80);
    expect(clipped).not.toMatch(/\s…$/);
  });
});

describe("createMetadata", () => {
  it("sets canonical, locale, and a large Twitter card", () => {
    const metadata = createMetadata({
      title: "CSV to HTML Table — HTML Tables",
      description: "Upload a CSV and export a semantic HTML table.",
      path: "/convert/csv-to-html-table",
    });
    expect(metadata.alternates).toEqual({ canonical: "https://www.htmltables.io/convert/csv-to-html-table" });
    expect(metadata.openGraph?.locale).toBe("en_US");
    expect(metadata.openGraph).not.toHaveProperty("images");
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  });

  it("omits canonical when asked", () => {
    const metadata = createMetadata({
      title: "Missing",
      description: "Gone",
      path: "/404",
      canonical: false,
    });
    expect(metadata.alternates).toBeUndefined();
  });

  it("includes CMS images only when provided", () => {
    const metadata = createMetadata({
      title: "Guide",
      description: "Guide copy",
      path: "/blog/example",
      image: "https://cdn.sanity.io/images/x/og.png",
    });
    expect(metadata.openGraph?.images).toEqual([{ url: "https://cdn.sanity.io/images/x/og.png", width: 1200, height: 630 }]);
  });
});

describe("metadataFromArticle", () => {
  it("prefers Sanity SEO fields over the article title", () => {
    const metadata = metadataFromArticle({
      ...article,
      seoTitle: "Borders in HTML tables",
      seoDescription: "Custom meta description.",
      canonicalPath: "/blog/html-table-borders",
      seoImageUrl: "https://cdn.example/seo.png",
      featuredImageUrl: "https://cdn.example/featured.png",
    });
    expect(metadata.title).toBe("Borders in HTML tables");
    expect(metadata.description).toBe("Custom meta description.");
    expect(metadata.path).toBe("/blog/html-table-borders");
    expect(metadata.image).toBe("https://cdn.example/seo.png");
    expect(metadata.type).toBe("article");
  });

  it("falls back to the article fields", () => {
    const metadata = metadataFromArticle(article);
    expect(metadata.title).toBe("HTML Table Borders — HTML Tables");
    expect(metadata.description).toBe("A practical look at table borders.");
    expect(metadata.path).toBe("/blog/html-table-borders");
    expect(metadata.image).toBeUndefined();
  });
});

describe("tagMetaDescription", () => {
  it("combines definition and usage", () => {
    const description = combineMetaDescription(
      "The table element represents tabular data arranged in rows and columns.",
      "Use table when the information is genuinely tabular.",
    );
    expect(tagMetaDescription({
      definition: "The table element represents tabular data arranged in rows and columns.",
      usage: "Use table when the information is genuinely tabular.",
    })).toBe(description);
    expect(description.length).toBeGreaterThan(80);
  });
});

describe("visualForArticleSlug", () => {
  it("maps article slugs onto matching OG art", async () => {
    const { visualForArticleSlug } = await import("./og-visual");
    expect(visualForArticleSlug("creating-a-sticky-header-for-html-tables")).toBe("sticky");
    expect(visualForArticleSlug("how-to-merge-cells-in-html-tables")).toBe("merge");
    expect(visualForArticleSlug("beginners-guide-to-html-tables")).toBe("code");
    expect(visualForArticleSlug("html-table-borders")).toBe("generator");
  });
});

describe("sitemapDate", () => {
  it("prefers the first valid timestamp", () => {
    expect(sitemapDate("not a date", "2024-06-01", "2024-01-01").toISOString()).toBe("2024-06-01T00:00:00.000Z");
  });
});
