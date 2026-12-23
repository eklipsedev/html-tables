import { getArticle } from "@/lib/content/provider";
import { clipMetaDescription } from "@/lib/seo";
import { createOgImage, OG_CONTENT_TYPE, OG_SIZE, visualForArticleSlug } from "@/lib/og-image";

export const alt = "HTML Tables guide";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  return createOgImage({
    eyebrow: "Guide",
    title: article?.title ?? "HTML Tables guide",
    description: article?.description ? clipMetaDescription(article.description, 140) : undefined,
    visual: visualForArticleSlug(slug),
  });
}
