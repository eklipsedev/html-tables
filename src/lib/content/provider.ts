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
  cta?: Partial<ArticleCta> | null;
  featuredImageUrl?: string;
  featuredImageAlt?: string;
};

export function isSanityConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_DATASET);
}

export function shouldUseFixtures(): boolean {
  if (isSanityConfigured()) return false;
  return process.env.VERCEL_ENV !== "production";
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
    cta: doc.cta ?? undefined,
    featuredImageUrl: doc.featuredImageUrl,
    featuredImageAlt: doc.featuredImageAlt,
  };
}

export async function getArticle(slug: string): Promise<Article | null> {
  if (shouldUseFixtures()) return getFixtureArticle(slug);
  if (!isSanityConfigured()) return null;

  const client = getSanityClient();
  if (!client) return null;
  const doc = await client.fetch<SanityArticle | null>(articleBySlugQuery, { slug });
  return mapSanityArticle(doc);
}

export async function getArticles(): Promise<Article[]> {
  if (shouldUseFixtures()) return articles;
  if (!isSanityConfigured()) return [];

  const client = getSanityClient();
  if (!client) return [];
  const docs = await client.fetch<SanityArticle[]>(articlesQuery);
  return docs.map((doc) => mapSanityArticle(doc)).filter((article): article is Article => Boolean(article));
}

export async function getFeaturedArticles(): Promise<Article[]> {
  const all = await getArticles();
  if (shouldUseFixtures()) return selectFeaturedArticles(all);

  const client = getSanityClient();
  if (!client) return selectFeaturedArticles(all);
  const result = await client.fetch<{ articles?: SanityArticle[] | null } | null>(featuredHomepageArticlesQuery);
  const featured = (result?.articles ?? [])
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
  const client = getSanityClient();
  if (!client) return tagPages;
  const docs = await client.fetch<SanityTag[]>(htmlTagsQuery);
  const bySlug = new Map((docs ?? []).map((doc) => [doc.slug, doc]));
  return tagPages.map((fixture) => overlayTag(fixture, bySlug.get(fixture.slug) ?? null));
}

export async function getPublishedTagPage(slug: string): Promise<TagPageDoc | null> {
  const fixture = getTagPage(slug);
  if (!fixture) return null;
  if (shouldUseFixtures() || !isSanityConfigured()) return fixture;
  const client = getSanityClient();
  if (!client) return fixture;
  const doc = await client.fetch<SanityTag | null>(htmlTagBySlugQuery, { slug });
  return overlayTag(fixture, doc);
}
