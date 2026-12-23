import { createOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-image";

export const alt = "HTML Table Generator — Build and Style Tables";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return createOgImage({
    eyebrow: "Free online tool",
    title: "HTML Table Generator",
    description: "Create, customize, and export responsive HTML tables in the browser.",
    visual: "generator",
  });
}
