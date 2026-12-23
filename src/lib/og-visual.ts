export type OgVisual = "generator" | "sticky" | "code" | "merge" | "tag" | "converter" | "faq" | "style";

export function visualForArticleSlug(slug: string): OgVisual {
  if (slug.includes("sticky")) return "sticky";
  if (slug.includes("merge")) return "merge";
  if (
    slug.includes("beginner") ||
    slug.includes("javascript") ||
    slug.includes("bold") ||
    slug.includes("youtube") ||
    slug.includes("sql") ||
    slug.includes("dead-images")
  ) {
    return "code";
  }
  return "generator";
}
