import type { Metadata } from "next";
import { SITE_NAME, SITE_ORIGIN, shouldIndexSite } from "./site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  image?: string;
};

export function createMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  image,
}: PageMeta): Metadata {
  const url = `${SITE_ORIGIN}${path === "/" ? "" : path}`;
  const index = shouldIndexSite();

  return {
    title,
    description,
    metadataBase: new URL(SITE_ORIGIN),
    alternates: { canonical: url },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type,
      publishedTime,
      modifiedTime,
      authors,
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}
