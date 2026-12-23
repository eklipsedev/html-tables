import { getCssProperty } from "@/lib/content/reference";
import { createOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-image";

export const alt = "CSS property for HTML tables";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getCssProperty(slug);
  return createOgImage({
    eyebrow: "CSS property",
    title: doc?.title ?? "CSS for HTML tables",
    description: doc?.description,
    visual: "style",
  });
}
