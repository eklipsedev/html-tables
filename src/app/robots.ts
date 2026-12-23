import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { isProductionDeployment, shouldIndexSite, SITE_ORIGIN } from "@/lib/site";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const index = await shouldIndexCurrentRequest();
  if (!index) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api/"] },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  };
}

async function shouldIndexCurrentRequest(): Promise<boolean> {
  try {
    const headerStore = await headers();
    const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
    if (host) return shouldIndexSite(host);
  } catch {
    // Build-time generation has no request headers.
  }
  return isProductionDeployment();
}
