import { converters, cssProperties, faqs, htmlAttributes, htmlTags } from "./content/reference";
import type { Article } from "./content/types";

export type SearchItem = {
  href: string;
  title: string;
  group: string;
  description: string;
};

export function getStaticSearchIndex(): SearchItem[] {
  return [
    { href: "/", title: "HTML Table Generator", group: "Product", description: "Create and export HTML tables." },
    { href: "/blog", title: "Blog and guides", group: "Learn", description: "Tutorials about HTML tables." },
    { href: "/faq", title: "FAQ", group: "Learn", description: "Common questions about HTML tables." },
    { href: "/tags", title: "HTML tags", group: "Reference", description: "HTML elements used to build tables." },
    { href: "/attributes", title: "HTML attributes", group: "Reference", description: "colspan, rowspan, and other table attributes." },
    { href: "/properties", title: "CSS properties", group: "Reference", description: "CSS used to style tables." },
    ...converters.map((item) => ({
      href: `/convert/${item.slug}`,
      title: item.title,
      group: "Convert",
      description: item.description,
    })),
    ...htmlTags.map((item) => ({
      href: `/tags/${item.slug}`,
      title: item.title,
      group: "HTML tags",
      description: item.description,
    })),
    ...htmlAttributes.map((item) => ({
      href: `/attributes/${item.slug}`,
      title: item.title,
      group: "HTML attributes",
      description: item.description,
    })),
    ...cssProperties.map((item) => ({
      href: `/properties/${item.slug}`,
      title: item.title,
      group: "CSS properties",
      description: item.description,
    })),
    ...faqs.map((item) => ({
      href: `/faq/${item.slug}`,
      title: item.question,
      group: "FAQ",
      description: item.description,
    })),
  ];
}

export function articleSearchItems(articles: Article[]): SearchItem[] {
  return articles.map((item) => ({
    href: `/blog/${item.slug}`,
    title: item.title,
    group: "Guides",
    description: item.description,
  }));
}

export function buildSearchIndex(articles: Article[]): SearchItem[] {
  return [...getStaticSearchIndex(), ...articleSearchItems(articles)];
}

/** @deprecated Use buildSearchIndex with published articles. */
export function getSearchIndex(): SearchItem[] {
  return getStaticSearchIndex();
}

export function searchItems(query: string, items: SearchItem[] | undefined): SearchItem[] {
  const catalog = items ?? [];
  const needle = query.trim().toLowerCase();
  if (!needle) return catalog.slice(0, 8);
  return catalog
    .filter((item) => `${item.title} ${item.description} ${item.group}`.toLowerCase().includes(needle))
    .slice(0, 12);
}

export function assertSearchDestinationsExist(items: SearchItem[], availableHrefs: Set<string>): SearchItem[] {
  return items.filter((item) => !availableHrefs.has(item.href));
}
