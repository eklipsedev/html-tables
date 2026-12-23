import { getPublishedTagPage } from "@/lib/content/provider";
import { formatTagName } from "@/lib/content/tag-catalog";
import { createOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-image";

export const alt = "HTML table tag reference";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = await getPublishedTagPage(slug);
  return createOgImage({
    eyebrow: "HTML tag",
    title: doc ? `HTML ${formatTagName(doc.slug)} Tag` : "HTML table tags",
    description: doc?.definition,
    visual: "tag",
    token: doc?.slug ?? "table",
  });
}
