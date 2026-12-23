import type { MetadataRoute } from "next";
import { SITE_ORIGIN, shouldIndexSite } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!shouldIndexSite()) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api/"] },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  };
}
