import type { Article } from "./types";
import { sortArticlesEditorially } from "./article-taxonomy";

export function adjacentArticles(
  current: Article,
  articles: Article[],
): { previous: Article | null; next: Article | null } {
  const inCategory = sortArticlesEditorially(
    articles.filter((article) => article.slug !== current.slug && article.category?.slug && article.category.slug === current.category?.slug),
  );
  const sequence =
    inCategory.length > 0
      ? sortArticlesEditorially([current, ...inCategory])
      : sortArticlesEditorially(articles);
  const index = sequence.findIndex((article) => article.slug === current.slug);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: sequence[index - 1] ?? null,
    next: sequence[index + 1] ?? null,
  };
}

export function relatedArticles(
  current: Article,
  articles: Article[],
  options: { exclude?: string[]; limit?: number } = {},
): Article[] {
  const limit = options.limit ?? 3;
  const excluded = new Set([current.slug, ...(options.exclude ?? [])]);
  const bySlug = new Map(articles.map((article) => [article.slug, article]));
  const picked: Article[] = [];

  const take = (article: Article | undefined) => {
    if (!article || excluded.has(article.slug)) return;
    excluded.add(article.slug);
    picked.push(article);
  };

  for (const slug of current.relatedSlugs ?? []) take(bySlug.get(slug));

  if (picked.length < limit && current.category?.slug) {
    for (const article of sortArticlesEditorially(articles)) {
      if (article.category?.slug === current.category.slug) take(article);
      if (picked.length >= limit) break;
    }
  }

  if (picked.length < limit) {
    for (const article of sortArticlesEditorially(articles)) {
      take(article);
      if (picked.length >= limit) break;
    }
  }

  return picked.slice(0, limit);
}
