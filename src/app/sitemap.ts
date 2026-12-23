import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/content/provider";
import { converters, cssProperties, faqs, htmlAttributes, htmlTags } from "@/lib/content/reference";
import { SITE_ORIGIN } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles();
  const staticPaths = ["/", "/blog", "/faq", "/tags", "/attributes", "/properties", "/contact", "/privacy-policy"];
  const extra = [
    ...articles.map((article) => `/blog/${article.slug}`),
    ...htmlTags.map((item) => `/tags/${item.slug}`),
    ...htmlAttributes.map((item) => `/attributes/${item.slug}`),
    ...cssProperties.map((item) => `/properties/${item.slug}`),
    ...faqs.map((item) => `/faq/${item.slug}`),
    ...converters.map((item) => `/convert/${item.slug}`),
  ];

  return [
    ...staticPaths.map((path) => ({
      url: `${SITE_ORIGIN}${path === "/" ? "" : path}`,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.6,
    })),
    ...extra.map((path) => ({
      url: `${SITE_ORIGIN}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
