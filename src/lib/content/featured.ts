import type { Article } from "@/lib/content/types";

export const PREFERRED_HOMEPAGE_ARTICLE_SLUGS = [
  "beginners-guide-to-html-tables",
  "creating-a-sticky-header-for-html-tables",
  "how-to-merge-cells-in-html-tables",
] as const;

export const PREFERRED_TAGS_GUIDE_SLUGS = [
  "beginners-guide-to-html-tables",
  "how-to-merge-cells-in-html-tables",
  "creating-a-sticky-header-for-html-tables",
] as const;

export function selectFeaturedArticles(articles: Article[], featuredFromCms: Article[] = []): Article[] {
  const cms = featuredFromCms.filter((article) => Boolean(article.slug));
  if (cms.length > 0) return cms.slice(0, 3);

  const bySlug = new Map(articles.map((article) => [article.slug, article]));
  const preferred = PREFERRED_HOMEPAGE_ARTICLE_SLUGS.map((slug) => bySlug.get(slug)).filter(
    (article): article is Article => Boolean(article),
  );
  const rest = articles.filter((article) => !PREFERRED_HOMEPAGE_ARTICLE_SLUGS.includes(article.slug as (typeof PREFERRED_HOMEPAGE_ARTICLE_SLUGS)[number]));
  return [...preferred, ...rest].slice(0, 3);
}

export function selectTagsLandingGuides(articles: Article[]): Article[] {
  const bySlug = new Map(articles.map((article) => [article.slug, article]));
  const preferred = PREFERRED_TAGS_GUIDE_SLUGS.map((slug) => bySlug.get(slug)).filter(
    (article): article is Article => Boolean(article),
  );
  return preferred.slice(0, 3);
}
