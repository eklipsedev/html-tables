import { getHtmlAttribute } from "@/lib/content/reference";
import { createOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-image";

export const alt = "HTML table attribute reference";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getHtmlAttribute(slug);
  return createOgImage({
    eyebrow: "HTML attribute",
    title: doc?.title ?? "HTML table attributes",
    description: doc?.description,
    visual: "merge",
  });
}
