export const SITE_ORIGIN = "https://www.htmltables.io";
export const SITE_NAME = "HTML Tables";
export const SITE_LOGO_URL = `${SITE_ORIGIN}/icon`;
export const PRODUCTION_HOSTS = ["www.htmltables.io", "htmltables.io"] as const;

export const implementedNav = {
  generator: { href: "/", label: "Generator" },
  blog: { href: "/blog", label: "Blog and Guides" },
  faq: { href: "/faq", label: "FAQ" },
  properties: { href: "/properties", label: "CSS Properties" },
  tags: { href: "/tags", label: "HTML Tags" },
  attributes: { href: "/attributes", label: "HTML Attributes" },
  csv: { href: "/convert/csv-to-html-table", label: "CSV to HTML" },
  excel: { href: "/convert/excel-to-html-table", label: "Excel to HTML" },
  sheets: { href: "/convert/google-sheets-to-html-table", label: "Google Sheets to HTML" },
  markdown: { href: "/convert/markdown-to-html-table", label: "Markdown to HTML" },
  json: { href: "/convert/json-to-html-table", label: "JSON to HTML" },
  contact: { href: "/contact", label: "Contact" },
  privacy: { href: "/privacy-policy", label: "Privacy Policy" },
} as const;

export function hostnameFromHostHeader(host: string | null | undefined): string {
  return (host ?? "").split(",")[0]?.trim().split(":")[0]?.toLowerCase() ?? "";
}

export function isPublicProductionHost(host: string | null | undefined): boolean {
  const hostname = hostnameFromHostHeader(host);
  return (PRODUCTION_HOSTS as readonly string[]).includes(hostname);
}

export function isProductionDeployment(): boolean {
  return process.env.VERCEL_ENV === "production";
}

/** GA4 Measurement ID. Not a secret; override with NEXT_PUBLIC_GA_MEASUREMENT_ID. */
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-SS5MTSG9YX";

export function shouldLoadGoogleAnalytics(): boolean {
  if (!GA_MEASUREMENT_ID) {
    return false;
  }
  if (process.env.VERCEL_ENV) {
    return isProductionDeployment();
  }
  return process.env.NODE_ENV === "production";
}

export function shouldIndexSite(host?: string | null): boolean {
  if (host != null && host !== "") {
    return isPublicProductionHost(host);
  }
  return false;
}
