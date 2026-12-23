export const SITE_ORIGIN = "https://www.htmltables.io";
export const SITE_NAME = "HTML Tables";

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

export function isProductionDeployment(): boolean {
  return process.env.VERCEL_ENV === "production";
}

export function shouldIndexSite(): boolean {
  return isProductionDeployment();
}
