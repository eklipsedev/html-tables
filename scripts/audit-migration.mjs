import { mkdirSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";

const inventory = JSON.parse(await readFile(new URL("./legacy-urls.json", import.meta.url), "utf8"));
const stagingOrigin = process.env.AUDIT_BASE_URL || inventory.stagingOrigin;
const productionOrigin = inventory.origin;

async function fetchStatus(url) {
  try {
    const response = await fetch(url, { redirect: "manual" });
    return {
      status: response.status,
      location: response.headers.get("location") || "",
      robots: response.headers.get("x-robots-tag") || "",
      canonical: "",
    };
  } catch (error) {
    return { status: 0, location: "", robots: "", canonical: String(error) };
  }
}

function csvEscape(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

const rows = [
  [
    "original_url",
    "intended_new_url",
    "staging_status",
    "redirect_destination",
    "canonical_url",
    "x_robots_tag",
    "source_content_type",
    "migration_status",
    "required_action",
  ],
];

let missingArticles = 0;
for (const routePath of inventory.paths) {
  const original = `${productionOrigin}${routePath === "/" ? "" : routePath}`;
  const intended = `${productionOrigin}${routePath === "/" ? "" : routePath}`;
  const staging = `${stagingOrigin}${routePath === "/" ? "" : routePath}`;
  const result = await fetchStatus(staging);
  const isArticle = routePath.startsWith("/blog/");
  let status = "ok";
  let action = "";
  if (result.status === 404) {
    status = "missing";
    action = isArticle ? "Publish migrated Sanity article" : "Implement or redirect with a confirmed mapping";
    if (isArticle) missingArticles += 1;
  } else if (result.status >= 300 && result.status < 400) {
    status = "redirect";
    action = "Confirm this redirect is intentional";
  }
  const type = routePath.startsWith("/blog")
    ? "article"
    : routePath.startsWith("/tags")
      ? "html-tag"
      : routePath.startsWith("/attributes")
        ? "html-attribute"
        : routePath.startsWith("/properties")
          ? "css-property"
          : routePath.startsWith("/convert")
            ? "converter"
            : routePath.startsWith("/faq")
              ? "faq"
              : routePath === "/contact"
                ? "contact"
                : routePath === "/privacy-policy"
                  ? "privacy"
                  : "page";
  rows.push([
    original,
    intended,
    String(result.status),
    result.location,
    intended,
    result.robots,
    type,
    status,
    action,
  ]);
}

const csv = rows.map((row) => row.map(csvEscape).join(",")).join("\n");
const outPath = path.join(process.cwd(), "docs/url-migration-audit.csv");
mkdirSync(path.dirname(outPath), { recursive: true });
writeFileSync(outPath, `${csv}\n`);

console.log(`Wrote ${outPath}`);
console.log(`Staging origin: ${stagingOrigin}`);
console.log(`Missing article routes: ${missingArticles}`);
if (missingArticles > 0) process.exitCode = 1;
