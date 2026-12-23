import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { highlightCode } from "@/lib/highlight";
import { uniqueHeadingId } from "@/lib/heading-id";
import { shouldShowLineNumbers } from "@/lib/line-highlights";
import type { CalloutTone, PortableBlock } from "@/lib/content/types";
import { CodeBlockView } from "./code-block";
import { EditorialCallout } from "./editorial-callout";
import { ClickToLoadVideo } from "./click-to-load-video";
import { CodeExampleClient } from "@/components/docs/code-example-client";
import { resolveInteractiveExample, type ResolvedExample } from "@/lib/content/resolve-example";

type PreparedBlock = PortableBlock & {
  highlighted?: string;
  headingId?: string;
  example?: ResolvedExample | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

async function prepareBlocks(blocks: PortableBlock[]): Promise<PreparedBlock[]> {
  const used = new Set<string>();
  const prepared: PreparedBlock[] = [];
  for (const block of blocks) {
      if (block._type === "block" && (block.style === "h2" || block.style === "h3")) {
        const children = Array.isArray(block.children) ? block.children : [];
        const text = children
          .map((child) => (isRecord(child) && typeof child.text === "string" ? child.text : ""))
          .join("");
        prepared.push({ ...block, headingId: uniqueHeadingId(text, used) });
        continue;
      }
      if (block._type === "interactiveExample") {
        const exampleId = typeof block.exampleId === "string" ? block.exampleId : "";
        const html = typeof block.handAuthoredHtml === "string" ? block.handAuthoredHtml : undefined;
        const css = typeof block.handAuthoredCss === "string" ? block.handAuthoredCss : undefined;
        prepared.push({
          ...block,
          example: await resolveInteractiveExample({
            exampleId: exampleId || undefined,
            title: typeof block.title === "string" ? block.title : "Example",
            description: typeof block.description === "string" ? block.description : undefined,
            html,
            css,
            previewHtml: typeof block.previewHtml === "string" ? block.previewHtml : undefined,
            generatorCompatible: typeof block.generatorCompatible === "boolean" ? block.generatorCompatible : undefined,
            responsive: Boolean(block.responsivePreview),
            caption: typeof block.caption === "string" ? block.caption : undefined,
            defaultTab:
              block.defaultTab === "html" || block.defaultTab === "css" || block.defaultTab === "combined" || block.defaultTab === "preview"
                ? block.defaultTab
                : "preview",
            allowFullscreen: block.allowFullscreen !== false,
          }),
        });
        continue;
      }
      if (block._type !== "codeBlock") {
        prepared.push(block);
        continue;
      }
      const code = typeof block.code === "string" ? block.code : "";
      const language = typeof block.language === "string" ? block.language : "html";
      const showLineNumbers = typeof block.showLineNumbers === "boolean" ? block.showLineNumbers : undefined;
      const highlightedLines = typeof block.highlightedLines === "string" ? block.highlightedLines : undefined;
      prepared.push({
        ...block,
        highlighted: await highlightCode(code, language, { highlightLines: highlightedLines, showLineNumbers }),
      });
  }
  return prepared;
}

function hrefFromMark(value: unknown): string {
  if (!isRecord(value)) return "#";
  if (typeof value.href === "string" && value.href) return value.href;
  return "#";
}

function headingIdFrom(value: unknown, fallback?: string): string | undefined {
  if (isRecord(value) && typeof value.headingId === "string") return value.headingId;
  return fallback;
}

const components: PortableTextComponents = {
  block: {
    h2: ({ children, value }) => (
      <h2 id={headingIdFrom(value, value._key)} className="scroll-mt-24">
        {children}
      </h2>
    ),
    h3: ({ children, value }) => (
      <h3 id={headingIdFrom(value, value._key)} className="scroll-mt-24">
        {children}
      </h3>
    ),
    h4: ({ children }) => <h4>{children}</h4>,
    normal: ({ children }) => <p>{children}</p>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>,
  },
  marks: {
    code: ({ children }) => <code className="inline-code">{children}</code>,
    underline: ({ children }) => <u>{children}</u>,
    "strike-through": ({ children }) => <s>{children}</s>,
    link: ({ children, value }) => {
      const href = hrefFromMark(value);
      const external = href.startsWith("http");
      return (
        <a href={href} rel={external ? "noreferrer" : undefined}>
          {children}
        </a>
      );
    },
    internalLink: ({ children, value }) => {
      const href = hrefFromMark(value);
      if (!href || href === "#") return <>{children}</>;
      return <Link href={href}>{children}</Link>;
    },
  },
  types: {
    codeBlock: ({ value }) => {
      const code = typeof value.code === "string" ? value.code : "";
      const language = typeof value.language === "string" ? value.language : "html";
      const html = typeof value.highlighted === "string" ? value.highlighted : "";
      const numbered = shouldShowLineNumbers(code, typeof value.showLineNumbers === "boolean" ? value.showLineNumbers : undefined);
      return (
        <CodeBlockView
          code={code}
          html={html}
          language={language}
          filename={typeof value.filename === "string" ? value.filename : undefined}
          caption={typeof value.caption === "string" ? value.caption : undefined}
          numbered={numbered}
        />
      );
    },
    callout: ({ value }) => (
      <EditorialCallout tone={typeof value.tone === "string" ? (value.tone as CalloutTone) : "note"} heading={typeof value.heading === "string" ? value.heading : undefined}>
        {typeof value.text === "string" ? value.text : null}
      </EditorialCallout>
    ),
    interactiveExample: ({ value }) => {
      const example = isRecord(value) ? value.example : null;
      if (!example || !isRecord(example) || typeof example.html !== "string") return null;
      return <CodeExampleClient {...(example as ResolvedExample)} />;
    },
    generatorCta: ({ value }) => (
      <EditorialCallout tone="generator" heading={typeof value.heading === "string" ? value.heading : "Generator"}>
        {typeof value.text === "string" ? <p>{value.text}</p> : null}
        <Link href="/" className="mt-2 inline-block">
          Open the generator
        </Link>
      </EditorialCallout>
    ),
    commonMistake: ({ value }) => (
      <EditorialCallout tone="mistake" heading={typeof value.title === "string" ? value.title : "Common mistake"}>
        {typeof value.explanation === "string" ? value.explanation : null}
      </EditorialCallout>
    ),
    comparisonTable: ({ value }) => {
      const config = isRecord(value.config) ? value.config : value;
      const rows = Array.isArray(config.rows) ? (config.rows as unknown[]) : [];
      if (!rows.length) return null;
      return (
        <div className="table_component" role="region" tabIndex={0}>
          <table>
            {typeof config.caption === "string" && config.caption ? <caption>{config.caption}</caption> : null}
            <tbody>
              {rows.map((row, rowIndex) => {
                const record = isRecord(row) ? row : {};
                const cells = Array.isArray(record.cells) ? (record.cells as unknown[]) : [];
                const Tag = record.kind === "header" ? "th" : "td";
                return (
                  <tr key={rowIndex}>
                    {cells.map((cell, cellIndex) => {
                      const item = isRecord(cell) ? cell : {};
                      return (
                        <Tag key={cellIndex} scope={Tag === "th" ? "col" : undefined}>
                          {typeof item.text === "string" ? item.text : ""}
                        </Tag>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
    },
    imageWithAlt: ({ value }) => {
      const url = typeof value.url === "string" ? value.url : "";
      if (!url) return null;
      const alt = typeof value.alt === "string" ? value.alt : "";
      return (
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt={alt} />
          {typeof value.caption === "string" ? <figcaption>{value.caption}</figcaption> : null}
        </figure>
      );
    },
    videoEmbed: ({ value }) => {
      if (typeof value.url !== "string" || typeof value.title !== "string") return null;
      return (
        <ClickToLoadVideo
          url={value.url}
          title={value.title}
          caption={typeof value.caption === "string" ? value.caption : undefined}
        />
      );
    },
  },
};

export async function PortableTextBody({ value }: { value: PortableBlock[] }) {
  const prepared = await prepareBlocks(value);
  return (
    <div className="article-prose">
      <PortableText value={prepared} components={components} />
    </div>
  );
}

export function portableHeadings(blocks: PortableBlock[]): Array<{ id: string; text: string; level: 2 | 3 }> {
  const used = new Set<string>();
  return blocks.flatMap((block) => {
    if (block._type !== "block" || (block.style !== "h2" && block.style !== "h3")) return [];
    const children = Array.isArray(block.children) ? block.children : [];
    const text = children
      .map((child) => (isRecord(child) && typeof child.text === "string" ? child.text : ""))
      .join("");
    return [{ id: uniqueHeadingId(text, used), text, level: block.style === "h3" ? 3 : 2 }];
  });
}

export { articlePlainText, readingTimeFromText } from "@/lib/reading-time";
