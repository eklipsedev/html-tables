import { contentSource, hasSanityConfig } from "@/sanity/env";
import { getSanityClient } from "@/sanity/client";
import { articleBySlugQuery, articlesQuery, featuredHomepageArticlesQuery, htmlTagBySlugQuery, htmlTagsQuery } from "@/sanity/queries";
import { selectFeaturedArticles } from "./featured";
import { getFixtureArticle, articles } from "./fixtures";
import { getTagPage, tagPages } from "./tag-docs";
import type { Article, ArticleCategory, ArticleCta, ArticleSocialLink, PortableBlock, TagPageDoc } from "./types";

type SanityArticle = {
  slug?: string;
  title?: string;
  description?: string;
  author?: string;
  authorTitle?: string;
  authorBio?: string;
  authorImage?: string;
  authorWebsite?: string;
  socialLinks?: ArticleSocialLink[] | null;
  publishedAt?: string;
  updatedAt?: string;
  body?: PortableBlock[];
  plainText?: string;
  categories?: Array<ArticleCategory | null> | null;
  relatedSlugs?: Array<string | null> | null;
  relatedTagSlugs?: Array<string | null> | null;
  relatedPropertySlugs?: Array<string | null> | null;
  tocLabels?: Array<{ heading?: string | null; label?: string | null } | null> | null;
  cta?: Partial<ArticleCta> | null;
  featuredImageUrl?: string;
  featuredImageAlt?: string;
  seo?: {
    title?: string | null;
    description?: string | null;
    canonicalPath?: string | null;
    ogImageUrl?: string | null;
  } | null;
};

export type ContentLoadResult<T> = {
  ok: true;
  source: "fixtures" | "sanity";
  data: T;
} | {
  ok: false;
  source: "sanity";
  error: string;
};

export function isSanityConfigured(): boolean {
  return hasSanityConfig();
}

export function shouldUseFixtures(): boolean {
  return contentSource() === "fixtures";
}

function logContentDiagnostic(message: string, extra?: Record<string, unknown>) {
  console.info(`[content] ${message}`, extra ?? "");
}

function failCms<T>(error: unknown, context: string): ContentLoadResult<T> {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[content] Sanity query failed (${context}): ${message}`);
  if (process.env.NODE_ENV === "production") {
    throw new Error(`Sanity content request failed (${context}). Refusing to treat this as an empty collection.`);
  }
  return { ok: false, source: "sanity", error: message };
}

async function fetchSanity<T>(query: string, params: Record<string, unknown> = {}, context: string): Promise<ContentLoadResult<T>> {
  const client = getSanityClient();
  if (!client) {
    return failCms(new Error("Sanity client is not configured"), context);
  }
  try {
    const data = await client.fetch<T>(query, params, {
      next: { tags: ["sanity", "articles"], revalidate: 60 },
    });
    return { ok: true, source: "sanity", data };
  } catch (error) {
    return failCms<T>(error, context);
  }
}

function compactSlugs(value?: Array<string | null> | null): string[] | undefined {
  const slugs = (value ?? []).filter((slug): slug is string => Boolean(slug));
  return slugs.length ? slugs : undefined;
}

function mapSanityArticle(doc: SanityArticle | null): Article | null {
  if (!doc?.slug || !doc.title) return null;
  const categories = (doc.categories ?? []).filter((item): item is ArticleCategory => Boolean(item?.slug && item.title));
  return {
    slug: doc.slug,
    title: doc.title,
    description: doc.description ?? "",
    author: doc.author ?? "HTML Tables",
    authorTitle: doc.authorTitle,
    authorBio: doc.authorBio,
    authorImage: doc.authorImage,
    authorWebsite: doc.authorWebsite,
    socialLinks: doc.socialLinks?.filter((link) => link.label && link.href),
    publishedAt: doc.publishedAt ?? "",
    updatedAt: doc.updatedAt ?? "",
    body: [],
    portableBody: Array.isArray(doc.body) ? doc.body : [],
    plainText: doc.plainText,
    category: categories[0],
    categories,
    relatedSlugs: compactSlugs(doc.relatedSlugs),
    relatedTagSlugs: compactSlugs(doc.relatedTagSlugs),
    relatedPropertySlugs: compactSlugs(doc.relatedPropertySlugs),
    tocLabels: (doc.tocLabels ?? [])
      .map((item) =>
        item?.heading && item.label ? { heading: item.heading, label: item.label } : null,
      )
      .filter((item): item is { heading: string; label: string } => Boolean(item)),
    cta: doc.cta ?? undefined,
    featuredImageUrl: doc.featuredImageUrl,
    featuredImageAlt: doc.featuredImageAlt,
    seoTitle: doc.seo?.title ?? undefined,
    seoDescription: doc.seo?.description ?? undefined,
    canonicalPath: doc.seo?.canonicalPath ?? undefined,
    seoImageUrl: doc.seo?.ogImageUrl ?? undefined,
  };
}

export async function getArticle(slug: string): Promise<Article | null> {
  if (shouldUseFixtures()) return getFixtureArticle(slug);
  if (!isSanityConfigured()) return null;

  const result = await fetchSanity<SanityArticle | null>(articleBySlugQuery, { slug }, `article:${slug}`);
  if (!result.ok) return null;
  return mapSanityArticle(result.data);
}

export async function getArticles(): Promise<Article[]> {
  if (shouldUseFixtures()) {
    logContentDiagnostic("using development fixtures", { count: articles.length });
    return articles;
  }
  if (!isSanityConfigured()) {
    logContentDiagnostic("Sanity is not configured; published article list is empty");
    return [];
  }

  const result = await fetchSanity<SanityArticle[]>(articlesQuery, {}, "articles");
  if (!result.ok) return [];
  const mapped = (result.data ?? [])
    .map((doc) => mapSanityArticle(doc))
    .filter((article): article is Article => Boolean(article));
  logContentDiagnostic("loaded published articles from Sanity", { count: mapped.length });
  return mapped;
}

export async function getFeaturedArticles(): Promise<Article[]> {
  const all = await getArticles();
  if (shouldUseFixtures()) return selectFeaturedArticles(all);
  if (!isSanityConfigured()) return selectFeaturedArticles(all);

  const result = await fetchSanity<{ articles?: SanityArticle[] | null } | null>(
    featuredHomepageArticlesQuery,
    {},
    "featured-articles",
  );
  if (!result.ok) return selectFeaturedArticles(all);
  const featured = (result.data?.articles ?? [])
    .map((doc) => mapSanityArticle(doc))
    .filter((article): article is Article => Boolean(article));
  return selectFeaturedArticles(all, featured);
}

type SanityTag = {
  slug?: string;
  title?: string;
  displayName?: string;
  category?: TagPageDoc["category"];
  summary?: string;
  directorySummary?: string;
  definition?: string;
  syntax?: string;
  accessibility?: string;
  primaryExampleId?: string;
  relatedSlugs?: string[];
  relatedArticleSlugs?: string[];
};

function overlayTag(fixture: TagPageDoc, cms: SanityTag | null): TagPageDoc {
  if (!cms) return fixture;
  return {
    ...fixture,
    title: cms.title || fixture.title,
    displayName: cms.displayName || fixture.displayName,
    category: cms.category || fixture.category,
    definition: cms.definition || cms.summary || fixture.definition,
    directorySummary: cms.directorySummary || cms.summary || fixture.directorySummary,
    description: cms.summary || fixture.description,
    syntax: cms.syntax || fixture.syntax,
    accessibility: cms.accessibility || fixture.accessibility,
    exampleId: cms.primaryExampleId || fixture.exampleId,
    relatedSlugs: cms.relatedSlugs?.filter(Boolean).length ? cms.relatedSlugs.filter((slug): slug is string => Boolean(slug)) : fixture.relatedSlugs,
    relatedArticleSlugs: cms.relatedArticleSlugs?.filter(Boolean).length
      ? cms.relatedArticleSlugs.filter((slug): slug is string => Boolean(slug))
      : fixture.relatedArticleSlugs,
  };
}

export async function getTagPages(): Promise<TagPageDoc[]> {
  if (shouldUseFixtures() || !isSanityConfigured()) return tagPages;
  const result = await fetchSanity<SanityTag[]>(htmlTagsQuery, {}, "html-tags");
  if (!result.ok) return tagPages;
  const bySlug = new Map((result.data ?? []).map((doc) => [doc.slug, doc]));
  return tagPages.map((fixture) => overlayTag(fixture, bySlug.get(fixture.slug) ?? null));
}

export async function getPublishedTagPage(slug: string): Promise<TagPageDoc | null> {
  const fixture = getTagPage(slug);
  if (!fixture) return null;
  if (shouldUseFixtures() || !isSanityConfigured()) return fixture;
  const result = await fetchSanity<SanityTag | null>(htmlTagBySlugQuery, { slug }, `html-tag:${slug}`);
  if (!result.ok) return fixture;
  return overlayTag(fixture, result.data);
}
