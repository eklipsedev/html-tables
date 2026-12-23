import { getConverter } from "@/lib/content/reference";
import { clipMetaDescription } from "@/lib/seo";
import { createOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-image";

export const alt = "HTML table converter";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getConverter(slug);
  return createOgImage({
    eyebrow: "Converter",
    title: doc?.title ?? "Convert to an HTML table",
    description: doc ? clipMetaDescription(doc.description, 140) : undefined,
    visual: "converter",
  });
}
