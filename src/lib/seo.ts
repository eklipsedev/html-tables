import type { Metadata } from "next";
import type { Article, ArticleBlock, FaqDoc, ReferenceDoc, TagPageDoc } from "./content/types";
import { SITE_NAME, SITE_ORIGIN } from "./site";

export const META_DESCRIPTION_MAX = 155;

type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  image?: string;
  canonical?: boolean;
};

export function clipMetaDescription(text: string, max = META_DESCRIPTION_MAX): string {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (cleaned.length <= max) return cleaned;
  const slice = cleaned.slice(0, max - 1);
  const cut = slice.lastIndexOf(" ");
  const trimmed = (cut > 80 ? slice.slice(0, cut) : slice).replace(/[,:;–-]+$/, "");
  return `${trimmed}…`;
}

export function combineMetaDescription(...parts: Array<string | undefined>): string {
  return clipMetaDescription(parts.filter(Boolean).join(" "));
}

export function referenceMetaDescription(doc: Pick<ReferenceDoc, "description" | "body">): string {
  const extra = firstParagraph(doc.body);
  return extra && extra !== doc.description ? combineMetaDescription(doc.description, extra) : clipMetaDescription(doc.description);
}

export function tagMetaDescription(doc: Pick<TagPageDoc, "definition" | "usage">): string {
  return combineMetaDescription(doc.definition, doc.usage);
}

export function faqMetaDescription(doc: Pick<FaqDoc, "description" | "body">): string {
  return referenceMetaDescription({ description: doc.description, body: doc.body });
}

export function metadataFromArticle(article: Article): PageMeta {
  const canonicalPath = article.canonicalPath?.trim();
  return {
    title: article.seoTitle?.trim() || `${article.title} — ${SITE_NAME}`,
    description: article.seoDescription?.trim() || article.description,
    path: canonicalPath ? normalizePath(canonicalPath) : `/blog/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt || undefined,
    modifiedTime: article.updatedAt || article.publishedAt || undefined,
    authors: article.author ? [article.author] : undefined,
    image: article.seoImageUrl || article.featuredImageUrl,
  };
}

export function createMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  image,
  canonical = true,
}: PageMeta): Metadata {
  const url = `${SITE_ORIGIN}${path === "/" ? "" : path}`;
  const images = image ? [{ url: image, width: 1200, height: 630 }] : undefined;

  return {
    title,
    description,
    metadataBase: new URL(SITE_ORIGIN),
    alternates: canonical ? { canonical: url } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      publishedTime,
      modifiedTime,
      authors,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export function sitemapDate(...candidates: Array<string | Date | null | undefined>): Date {
  for (const candidate of candidates) {
    if (!candidate) continue;
    const date = candidate instanceof Date ? candidate : new Date(candidate);
    if (!Number.isNaN(date.getTime())) return date;
  }
  return new Date();
}

function firstParagraph(body: ArticleBlock[]): string | undefined {
  const block = body.find((item) => item.type === "paragraph");
  return block && block.type === "paragraph" ? block.text : undefined;
}

function normalizePath(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    try {
      return new URL(path).pathname || "/";
    } catch {
      return path.startsWith("/") ? path : `/${path}`;
    }
  }
  return path.startsWith("/") ? path : `/${path}`;
}
