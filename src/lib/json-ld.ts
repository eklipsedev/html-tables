import type { Article, ArticleBlock, ConverterDoc, FaqDoc, ReferenceDoc, TagPageDoc } from "./content/types";
import { SITE_LOGO_URL, SITE_NAME, SITE_ORIGIN } from "./site";

export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_ORIGIN,
    logo: {
      "@type": "ImageObject",
      url: SITE_LOGO_URL,
    },
  };
}

export function webApplicationJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_NAME,
    url: SITE_ORIGIN,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    description,
    publisher: { "@id": ORGANIZATION_ID },
    image: SITE_LOGO_URL,
  };
}

export function blogPostingJsonLd(article: Article, path: string) {
  const published = article.publishedAt || undefined;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: published,
    dateModified: article.updatedAt && article.updatedAt !== article.publishedAt ? article.updatedAt : published,
    author: article.author ? { "@type": "Person", name: article.author } : undefined,
    publisher: { "@id": ORGANIZATION_ID },
    image: article.seoImageUrl || article.featuredImageUrl || SITE_LOGO_URL,
    mainEntityOfPage: `${SITE_ORIGIN}${path}`,
    url: `${SITE_ORIGIN}${path}`,
  };
}

export function techArticleJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: title,
    description,
    url: `${SITE_ORIGIN}${path}`,
    mainEntityOfPage: `${SITE_ORIGIN}${path}`,
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function faqPageJsonLd(items: Array<Pick<FaqDoc, "question"> & { answer: string }>, url?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function converterJsonLd(doc: ConverterDoc) {
  const url = `${SITE_ORIGIN}/convert/${doc.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: doc.title,
        url,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        description: doc.description,
        publisher: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "HowTo",
        name: doc.title,
        description: doc.description,
        url,
        step: doc.steps.map((text, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          text,
        })),
      },
    ],
  };
}

export function articleBlocksToPlainText(blocks: ArticleBlock[]): string {
  return blocks
    .flatMap((block) => {
      if (block.type === "paragraph" || block.type === "heading") return [block.text];
      if (block.type === "callout") return [block.heading, block.text].filter(Boolean) as string[];
      return [];
    })
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

export function faqAnswerText(doc: Pick<FaqDoc, "description" | "body">): string {
  return articleBlocksToPlainText(doc.body) || doc.description;
}

export function tagTechArticleJsonLd(doc: TagPageDoc) {
  return techArticleJsonLd({
    title: doc.title,
    description: doc.definition,
    path: `/tags/${doc.slug}`,
  });
}

export function referenceTechArticleJsonLd(doc: ReferenceDoc, path: string) {
  return techArticleJsonLd({
    title: doc.title,
    description: doc.description,
    path,
  });
}
