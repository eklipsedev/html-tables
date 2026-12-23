import { implementedNav } from "@/lib/site";
import type { Article, ArticleCategory, ArticleCta } from "./types";

type ArticleCtaInput = Pick<Article, "category" | "categories" | "cta">;

export const ARTICLE_CATEGORY_ORDER = [
  "getting-started",
  "table-styling",
  "advanced-tables",
  "html-and-css",
  "accessibility",
] as const;

export const ARTICLE_CATEGORY_TITLES: Record<string, string> = {
  "getting-started": "Getting started",
  "table-styling": "Table styling",
  "advanced-tables": "Advanced tables",
  "html-and-css": "HTML & CSS",
  accessibility: "Accessibility",
};

const DEFAULT_AUTHOR = {
  name: "Josh Hartman",
  title: "Founder of HTML Tables",
  bio: "Josh Hartman builds HTML Tables, a free visual generator and educational resource for semantic HTML tables.",
};

export function defaultArticleAuthor() {
  return DEFAULT_AUTHOR;
}

export function categoryTitle(slug: string, fallback?: string): string {
  return fallback || ARTICLE_CATEGORY_TITLES[slug] || "Guides";
}

export function articleEyebrow(article: Article): string {
  return article.category?.title || article.categories?.[0]?.title || "Guide";
}

export const CTA_VARIANTS: Record<"table" | "styling" | "html-css" | "conversion", ArticleCta> = {
  table: {
    heading: "Put your knowledge into practice.",
    text: "Use what you've learned to create a responsive HTML table in minutes.",
    primaryLabel: "Open Table Generator",
    primaryHref: "/#generator",
    secondaryLabel: "Import CSV",
    secondaryHref: implementedNav.csv.href,
  },
  styling: {
    heading: "See your styles in action.",
    text: "Experiment with colors, borders, spacing, and more in the HTML Table Generator.",
    primaryLabel: "Open Generator",
    primaryHref: "/#generator",
    secondaryLabel: "Explore CSS Properties",
    secondaryHref: implementedNav.properties.href,
  },
  "html-css": {
    heading: "Keep building your HTML skills.",
    text: "Explore practical guides, interactive examples, and free tools for working with HTML.",
    primaryLabel: "Explore all guides",
    primaryHref: implementedNav.blog.href,
    secondaryLabel: "Table Generator",
    secondaryHref: "/#generator",
  },
  conversion: {
    heading: "Turn your data into HTML.",
    text: "Convert spreadsheet data into clean, customizable HTML tables.",
    primaryLabel: "Import CSV",
    primaryHref: implementedNav.csv.href,
    secondaryLabel: "Open Table Generator",
    secondaryHref: "/#generator",
  },
};

export function ctaKindForCategory(slug?: string): keyof typeof CTA_VARIANTS {
  if (slug === "table-styling") return "styling";
  if (slug === "html-and-css" || slug === "accessibility") return "html-css";
  if (slug === "conversion") return "conversion";
  return "table";
}

export function resolveArticleCta(article: ArticleCtaInput): ArticleCta {
  const slug = article.category?.slug || article.categories?.[0]?.slug;
  const fallback = CTA_VARIANTS[ctaKindForCategory(slug)];
  return {
    ...fallback,
    ...article.cta,
    heading: article.cta?.heading || fallback.heading,
    text: article.cta?.text || fallback.text,
    primaryLabel: article.cta?.primaryLabel || fallback.primaryLabel,
    primaryHref: article.cta?.primaryHref || fallback.primaryHref,
    secondaryLabel: article.cta?.secondaryLabel || fallback.secondaryLabel,
    secondaryHref: article.cta?.secondaryHref || fallback.secondaryHref,
  };
}

export function sortArticlesEditorially(articles: Article[]): Article[] {
  return [...articles].sort((a, b) => {
    const catA = ARTICLE_CATEGORY_ORDER.indexOf(a.category?.slug as (typeof ARTICLE_CATEGORY_ORDER)[number]);
    const catB = ARTICLE_CATEGORY_ORDER.indexOf(b.category?.slug as (typeof ARTICLE_CATEGORY_ORDER)[number]);
    const orderA = catA === -1 ? ARTICLE_CATEGORY_ORDER.length : catA;
    const orderB = catB === -1 ? ARTICLE_CATEGORY_ORDER.length : catB;
    if (orderA !== orderB) return orderA - orderB;
    return (a.publishedAt || "").localeCompare(b.publishedAt || "") || a.title.localeCompare(b.title);
  });
}

export function groupArticlesByCategory(articles: Article[]): Array<{ category: ArticleCategory; articles: Article[] }> {
  const groups = new Map<string, { category: ArticleCategory; articles: Article[] }>();
  for (const article of sortArticlesEditorially(articles)) {
    const slug = article.category?.slug || "guides";
    const title = article.category?.title || "Guides";
    const existing = groups.get(slug);
    if (existing) {
      existing.articles.push(article);
    } else {
      groups.set(slug, { category: { slug, title }, articles: [article] });
    }
  }
  return [...groups.values()];
}

export type ArticlePromo = {
  heading: string;
  text: string;
  href: string;
  label: string;
  kind: "generator" | "reference" | "guides";
};

export function resolveArticlePromo(article: Article): ArticlePromo {
  const slug = article.category?.slug;
  if (slug === "html-and-css" || slug === "accessibility") {
    if (article.relatedPropertySlugs?.[0]) {
      return {
        heading: "CSS reference",
        text: "Look up the properties used to style HTML tables.",
        href: `${implementedNav.properties.href}/${article.relatedPropertySlugs[0]}`,
        label: "Explore CSS properties →",
        kind: "reference",
      };
    }
    if (article.relatedTagSlugs?.[0]) {
      return {
        heading: "HTML tag reference",
        text: "See syntax, examples, and how this element fits a table.",
        href: `${implementedNav.tags.href}/${article.relatedTagSlugs[0]}`,
        label: "Open tag reference →",
        kind: "reference",
      };
    }
    return {
      heading: "Keep learning",
      text: "Browse practical guides, interactive examples, and free tools.",
      href: implementedNav.blog.href,
      label: "View all guides →",
      kind: "guides",
    };
  }
  return {
    heading: "Build your own table",
    text: "Create and customize responsive HTML tables with our free visual generator.",
    href: "/#generator",
    label: "Open Generator →",
    kind: "generator",
  };
}
