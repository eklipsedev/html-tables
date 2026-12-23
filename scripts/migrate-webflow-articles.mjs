import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";
import { htmlToBlocks } from "@portabletext/block-tools";
import { Schema } from "@sanity/schema";
import { JSDOM } from "jsdom";

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "e93yncch";
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const API_VERSION = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";
const ORIGIN = "https://www.htmltables.io";
const SNAPSHOT_DIR = path.join(process.cwd(), "migrations/webflow-snapshot");

const SLUGS = [
  "beginners-guide-to-html-tables",
  "can-i-learn-javascript-without-html-and-css",
  "creating-a-sticky-header-for-html-tables",
  "how-to-bold-and-underline-in-html",
  "how-to-create-an-html-table-with-no-border",
  "how-to-display-sql-data-in-html",
  "how-to-fix-dead-images-in-html",
  "how-to-hide-and-show-a-row-in-an-html-table",
  "how-to-make-an-html-table-with-rounded-corners",
  "how-to-merge-cells-in-html-tables",
  "how-to-put-two-youtube-videos-side-by-side-in-html",
  "html-table-borders",
];

const CATEGORIES = {
  "beginners-guide-to-html-tables": ["getting-started", "Getting started"],
  "can-i-learn-javascript-without-html-and-css": ["html-and-css", "HTML & CSS"],
  "creating-a-sticky-header-for-html-tables": ["table-styling", "Table styling"],
  "how-to-bold-and-underline-in-html": ["html-and-css", "HTML & CSS"],
  "how-to-create-an-html-table-with-no-border": ["table-styling", "Table styling"],
  "how-to-display-sql-data-in-html": ["advanced-tables", "Advanced tables"],
  "how-to-fix-dead-images-in-html": ["html-and-css", "HTML & CSS"],
  "how-to-hide-and-show-a-row-in-an-html-table": ["advanced-tables", "Advanced tables"],
  "how-to-make-an-html-table-with-rounded-corners": ["table-styling", "Table styling"],
  "how-to-merge-cells-in-html-tables": ["advanced-tables", "Advanced tables"],
  "how-to-put-two-youtube-videos-side-by-side-in-html": ["html-and-css", "HTML & CSS"],
  "html-table-borders": ["table-styling", "Table styling"],
};

const RELATED = {
  "beginners-guide-to-html-tables": ["creating-a-sticky-header-for-html-tables", "html-table-borders"],
  "creating-a-sticky-header-for-html-tables": ["html-table-borders", "beginners-guide-to-html-tables"],
  "how-to-merge-cells-in-html-tables": ["beginners-guide-to-html-tables"],
  "how-to-put-two-youtube-videos-side-by-side-in-html": ["how-to-bold-and-underline-in-html", "how-to-fix-dead-images-in-html"],
};

const FEATURED = [
  "beginners-guide-to-html-tables",
  "creating-a-sticky-header-for-html-tables",
  "how-to-merge-cells-in-html-tables",
];

const IMAGE_HOSTS = new Set(["cdn.prod.website-files.com", "uploads-ssl.webflow.com", "assets-global.website-files.com"]);

function key() {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 12);
}

function decode(text) {
  return text
    .replace(/&#39;|&apos;|&#x27;/gi, "'")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .trim();
}

function toIsoDate(value) {
  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) return undefined;
  return new Date(parsed).toISOString();
}

function isSafeHref(href) {
  if (!href) return false;
  return /^(https?:|mailto:|tel:|\/|#)/i.test(href) && !/^\s*javascript:/i.test(href);
}

function allowedImageUrl(src) {
  if (!src) return null;
  try {
    const url = new URL(src, ORIGIN);
    if (!IMAGE_HOSTS.has(url.hostname)) return null;
    return url;
  } catch {
    return null;
  }
}

const LANGUAGE_MAP = {
  js: "javascript",
  javascript: "javascript",
  ts: "typescript",
  typescript: "typescript",
  html: "html",
  css: "css",
  json: "json",
  md: "markdown",
  markdown: "markdown",
  sql: "sql",
  php: "php",
  bash: "bash",
  sh: "bash",
  shell: "bash",
  xml: "xml",
  txt: "plaintext",
  text: "plaintext",
  plaintext: "plaintext",
};

function normalizeLanguage(value) {
  const raw = (value || "html").toLowerCase().trim();
  return LANGUAGE_MAP[raw] || "plaintext";
}

function compileBodyType() {
  const defaultSchema = Schema.compile({
    name: "html-tables-migration",
    types: [
      {
        type: "object",
        name: "codeBlock",
        fields: [
          { name: "language", type: "string" },
          { name: "filename", type: "string" },
          { name: "code", type: "text" },
        ],
      },
      {
        type: "object",
        name: "callout",
        fields: [
          { name: "tone", type: "string" },
          { name: "heading", type: "string" },
          { name: "text", type: "text" },
        ],
      },
      {
        type: "object",
        name: "comparisonTable",
        fields: [{ name: "caption", type: "string" }, { name: "config", type: "object" }],
      },
      {
        type: "object",
        name: "videoEmbed",
        fields: [
          { name: "url", type: "url" },
          { name: "title", type: "string" },
          { name: "caption", type: "string" },
        ],
      },
      {
        type: "object",
        name: "imageWithAlt",
        fields: [{ name: "alt", type: "string" }],
      },
      {
        type: "document",
        name: "article",
        fields: [
          {
            name: "body",
            type: "array",
            of: [
              {
                type: "block",
                styles: [
                  { title: "Normal", value: "normal" },
                  { title: "H2", value: "h2" },
                  { title: "H3", value: "h3" },
                  { title: "H4", value: "h4" },
                  { title: "Quote", value: "blockquote" },
                ],
                lists: [
                  { title: "Bullet", value: "bullet" },
                  { title: "Numbered", value: "number" },
                ],
                marks: {
                  decorators: [
                    { title: "Strong", value: "strong" },
                    { title: "Emphasis", value: "em" },
                    { title: "Code", value: "code" },
                    { title: "Underline", value: "underline" },
                    { title: "Strike", value: "strike-through" },
                  ],
                  annotations: [{ name: "link", type: "object", fields: [{ name: "href", type: "string" }] }],
                },
              },
              { type: "codeBlock" },
              { type: "callout" },
              { type: "comparisonTable" },
              { type: "videoEmbed" },
              { type: "imageWithAlt" },
            ],
          },
        ],
      },
    ],
  });
  return defaultSchema.get("article").fields.find((field) => field.name === "body").type;
}

function tableToConfig(table) {
  const caption = table.querySelector("caption")?.textContent?.trim() || "";
  const rows = [...table.querySelectorAll("tr")].map((row) => {
    const isHeader = Boolean(row.closest("thead")) || (row.querySelector("th") && !row.closest("tbody"));
    const cells = [...row.querySelectorAll("th,td")].map((cell) => ({
      _type: "tableCell",
      _key: key(),
      text: cell.textContent?.trim() ?? "",
      marks: [],
      href: null,
    }));
    return { _type: "tableRow", _key: key(), kind: isHeader ? "header" : "body", cells };
  });
  const firstIsHeader = rows[0]?.kind === "header";
  return {
    _type: "comparisonTable",
    _key: key(),
    caption,
    config: {
      caption,
      className: "table_component",
      hasHeaderRow: firstIsHeader,
      hasHeaderColumn: false,
      hasFooter: false,
      rows,
    },
  };
}

function calloutFromBlockquote(text) {
  const match = text.match(/^(Tip|Note|Warning|Important)\s*:\s*([\s\S]+)/i);
  if (!match) return null;
  const label = match[1].toLowerCase();
  const tone = label === "tip" ? "tip" : label === "warning" ? "warning" : "note";
  return {
    _type: "callout",
    _key: key(),
    tone,
    heading: match[1],
    text: match[2].trim(),
  };
}

function preprocess(articleHtml) {
  const dom = new JSDOM(`<body>${articleHtml}</body>`);
  const doc = dom.window.document;
  doc.querySelectorAll(".html-table-ad, .email-signup, script, style, .w-embed .table_component + *").forEach((el) => el.remove());
  doc.querySelectorAll("div.w-embed").forEach((embed) => {
    const iframe = embed.querySelector("iframe");
    if (iframe?.src) {
      const marker = doc.createElement("div");
      marker.setAttribute("data-video-url", iframe.src);
      marker.setAttribute("data-video-title", iframe.title || "Video");
      embed.replaceWith(marker);
      return;
    }
    const pre = embed.querySelector("pre");
    const code = embed.querySelector("code");
    if (pre && code) {
      const filename = embed.querySelector("h5")?.textContent?.trim() || "";
      const classLanguage = [...code.classList].find((cls) => cls.startsWith("language-"))?.replace("language-", "") || "";
      const language = /javascript|^js$/i.test(filename)
        ? "javascript"
        : /^css$/i.test(filename)
          ? "css"
          : /^sql$/i.test(filename)
            ? "sql"
            : /^php$/i.test(filename)
              ? "php"
              : normalizeLanguage(classLanguage || "html");
      const marker = doc.createElement("pre");
      marker.setAttribute("data-migrate-code", "true");
      marker.setAttribute("data-language", language);
      if (filename) marker.setAttribute("data-filename", filename);
      marker.textContent = code.textContent || "";
      embed.replaceWith(marker);
      return;
    }
    const table = embed.querySelector("table");
    if (table) {
      embed.replaceWith(table);
    }
  });
  return doc.body.innerHTML;
}

function convertBody(articleHtml) {
  const html = preprocess(articleHtml);
  const blockContentType = compileBodyType();
  return htmlToBlocks(html, blockContentType, {
    parseHtml: (value) => new JSDOM(value).window.document,
    rules: [
      {
        deserialize(el, next, block) {
          if (el.nodeType !== 1) return undefined;
          const tag = el.tagName.toLowerCase();
          if (tag === "a") {
            const href = el.getAttribute("href");
            if (!href) return undefined;
            if (!isSafeHref(href)) return next(el.childNodes);
            return {
              _type: "__annotation",
              markDef: { _key: key(), _type: "link", href },
              children: next(el.childNodes),
            };
          }
          if (tag === "pre" && el.getAttribute("data-migrate-code") === "true") {
            return block({
              _type: "codeBlock",
              _key: key(),
              language: el.getAttribute("data-language") || "html",
              filename: el.getAttribute("data-filename") || undefined,
              code: el.textContent?.replace(/^\n|\n$/g, "") ?? "",
            });
          }
          if (el.getAttribute("data-video-url")) {
            return block({
              _type: "videoEmbed",
              _key: key(),
              url: el.getAttribute("data-video-url"),
              title: el.getAttribute("data-video-title") || "Video",
            });
          }
          if (tag === "table") {
            return block(tableToConfig(el));
          }
          if (tag === "blockquote") {
            const text = el.textContent?.trim() ?? "";
            const callout = calloutFromBlockquote(text);
            if (callout) return block(callout);
            return undefined;
          }
          if (tag === "img") {
            const src = allowedImageUrl(el.getAttribute("src"));
            if (!src) return undefined;
            return block({
              _type: "imageWithAlt",
              _key: key(),
              alt: el.getAttribute("alt") || "Article image",
              sourceUrl: src.href,
            });
          }
          return undefined;
        },
      },
    ],
  });
}

function extract(html, slug) {
  const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  const jsonLd = jsonLdMatch ? JSON.parse(jsonLdMatch[1].replace(/&amp;/g, "&")) : {};
  const start = html.indexOf('class="text-rich-text w-richtext"');
  const articleStart = html.lastIndexOf("<", start);
  const bio = html.indexOf('text-rich-text is-bio');
  const articleEnd = bio === -1 ? html.indexOf("</article>", articleStart) : html.lastIndexOf("</article>", bio);
  const articleHtml = html.slice(articleStart, articleEnd > articleStart ? articleEnd : undefined);
  const title = decode(jsonLd.headline || html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || slug);
  const description = decode(jsonLd.description || "");
  const cover = html.match(/655[^"'\s]+beginner[^"'\s]*|cdn\.prod\.website-files\.com\/[^"']+\.(?:png|webp|jpg)/i);
  const coverMatch = [...html.matchAll(/https:\/\/cdn\.prod\.website-files\.com\/[^"']+\.(?:png|jpe?g|webp)/gi)]
    .map((item) => item[0])
    .find((url) => /beginner|sticky|border|merge|youtube|bold|sql|dead|hide|rounded|javascript|guide/i.test(url));
  return {
    slug,
    title,
    description,
    publishedAt: toIsoDate(jsonLd.datePublished),
    updatedAt: toIsoDate(jsonLd.dateModified),
    authorName: jsonLd.author?.name || "Josh Hartman",
    authorUrl: Array.isArray(jsonLd.author?.sameAs) ? jsonLd.author.sameAs[0] : undefined,
    articleHtml,
    coverUrl: coverMatch || null,
  };
}

async function fetchArticle(slug) {
  mkdirSync(SNAPSHOT_DIR, { recursive: true });
  const file = path.join(SNAPSHOT_DIR, `${slug}.html`);
  if (!existsSync(file)) {
    const response = await fetch(`${ORIGIN}/blog/${slug}`, { redirect: "follow" });
    if (!response.ok) throw new Error(`Failed to fetch ${slug}: ${response.status}`);
    writeFileSync(file, await response.text());
  }
  return readFileSync(file, "utf8");
}

async function uploadImage(client, url, filename) {
  const allowed = allowedImageUrl(url);
  if (!allowed) return null;
  const response = await fetch(allowed, { redirect: "manual", signal: AbortSignal.timeout(15_000) });
  if (!response.ok) return null;
  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length > 8_000_000) return null;
  const asset = await client.assets.upload("image", buffer, { filename: filename || allowed.pathname.split("/").pop() });
  return asset._id;
}

async function resolveBodyImages(body, client) {
  const resolved = [];
  for (const block of body) {
    if (block?._type === "imageWithAlt" && block.sourceUrl) {
      if (!client) {
        resolved.push(block);
        continue;
      }
      const assetId = await uploadImage(client, block.sourceUrl, block.sourceUrl.split("/").pop());
      if (!assetId) continue;
      const { sourceUrl, ...rest } = block;
      resolved.push({
        ...rest,
        asset: { _type: "reference", _ref: assetId },
      });
      continue;
    }
    resolved.push(block);
  }
  return resolved;
}

async function run() {
  const prepareOnly = process.argv.includes("--prepare-only");
  const token = process.env.SANITY_API_TOKEN || process.env.SANITY_WRITE_TOKEN;
  if (!prepareOnly && !token) {
    throw new Error("Missing SANITY_API_TOKEN. Run with: pnpm migrate:webflow-articles");
  }
  const client = prepareOnly
    ? null
    : createClient({
        projectId: PROJECT_ID,
        dataset: DATASET,
        apiVersion: API_VERSION,
        token,
        useCdn: false,
      });

  mkdirSync(SNAPSHOT_DIR, { recursive: true });
  const authorId = "author-josh-hartman";
  const authorImageUrl =
    "https://cdn.prod.website-files.com/62d6f7046a38086a75086622/655c35a225d668c29f92f1d4_twitter-pic.webp";
  const authorImageId = client ? await uploadImage(client, authorImageUrl, "josh-hartman.webp") : null;
  const authorDoc = {
    _id: authorId,
    _type: "author",
    name: "Josh Hartman",
    slug: { _type: "slug", current: "josh-hartman" },
    title: "Founder of HTML Tables",
    bio: "Josh Hartman builds HTML Tables, a free visual generator and educational resource for semantic HTML tables.",
    website: "https://www.htmltables.io",
    socialLinks: [{ _type: "socialLink", _key: key(), label: "Twitter", href: "https://twitter.com/eklipsedev" }],
    ...(authorImageId
      ? { image: { _type: "imageWithAlt", alt: "Josh Hartman", asset: { _type: "reference", _ref: authorImageId } } }
      : { authorImageUrl }),
  };
  writeFileSync(path.join(SNAPSHOT_DIR, "author.json"), JSON.stringify(authorDoc, null, 2));
  if (client) await client.createOrReplace(authorDoc);

  const categoryIds = {};
  for (const [slug, title] of Object.values(CATEGORIES).reduce((map, [id, title]) => map.set(id, title), new Map())) {
    const id = `category-${slug}`;
    categoryIds[slug] = id;
    const categoryDoc = {
      _id: id,
      _type: "category",
      title,
      slug: { _type: "slug", current: slug },
    };
    if (client) await client.createOrReplace(categoryDoc);
  }

  const created = [];
  for (const slug of SLUGS) {
    const html = await fetchArticle(slug);
    const source = extract(html, slug);
    const body = await resolveBodyImages(
      convertBody(source.articleHtml).map((block) => ({ ...block, _key: block._key || key() })),
      client,
    );
    const [categorySlug] = CATEGORIES[slug];
    let featuredImage;
    if (source.coverUrl && client) {
      const assetId = await uploadImage(client, source.coverUrl, `${slug}.png`);
      if (assetId) {
        featuredImage = { _type: "imageWithAlt", alt: source.title, asset: { _type: "reference", _ref: assetId } };
      }
    }
    const id = `article-${slug}`;
    const articleDoc = {
      _id: id,
      _type: "article",
      title: source.title,
      slug: { _type: "slug", current: slug },
      description: source.description,
      author: { _type: "reference", _ref: authorId },
      categories: [{ _type: "reference", _key: key(), _ref: categoryIds[categorySlug] }],
      publishedAt: source.publishedAt,
      updatedAt: source.updatedAt,
      body,
      seo: {
        title: `${source.title} — HTML Tables`.slice(0, 70),
        description: source.description.slice(0, 160),
        canonicalPath: `/blog/${slug}`,
      },
      ...(featuredImage ? { featuredImage } : {}),
      ...(source.coverUrl && !featuredImage ? { coverUrl: source.coverUrl } : {}),
    };
    writeFileSync(path.join(SNAPSHOT_DIR, `${slug}.json`), JSON.stringify(articleDoc, null, 2));
    if (client) await client.createOrReplace(articleDoc);
    const typeCounts = body.reduce((map, block) => {
      map[block._type] = (map[block._type] || 0) + 1;
      return map;
    }, {});
    created.push({ slug, id, blocks: body.length, types: typeCounts, bytes: JSON.stringify(articleDoc).length });
    console.log(`${prepareOnly ? "Prepared" : "Imported"} ${slug} (${body.length} blocks, ${JSON.stringify(articleDoc).length} bytes)`);
  }

  if (client) {
    for (const [slug, related] of Object.entries(RELATED)) {
      await client
        .patch(`article-${slug}`)
        .set({
          related: related.map((item) => ({ _type: "reference", _key: key(), _ref: `article-${item}` })),
        })
        .commit();
    }

    await client.createOrReplace({
      _id: "homePage",
      _type: "homePage",
      heading: "HTML Table Generator",
      intro: "Create, customize, and export responsive HTML tables.",
      featuredArticles: FEATURED.map((slug) => ({ _type: "reference", _key: key(), _ref: `article-${slug}` })),
    });
  }

  writeFileSync(
    path.join(SNAPSHOT_DIR, "import-summary.json"),
    JSON.stringify({ authorId, categoryIds, featured: FEATURED, related: RELATED, articles: created }, null, 2),
  );
  console.log(`${prepareOnly ? "Prepared" : "Imported"} ${created.length} articles for ${PROJECT_ID}/${DATASET}`);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
