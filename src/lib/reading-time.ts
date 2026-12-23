import type { Article, PortableBlock } from "@/lib/content/types";

const WORDS_PER_MINUTE = 225;

export function readingTimeFromWordCount(words: number): number {
  if (words <= 0) return 0;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function readingTimeFromText(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return readingTimeFromWordCount(words);
}

export function collectPortableText(value: unknown): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(collectPortableText).join(" ");
  if (typeof value !== "object") return "";
  const block = value as Record<string, unknown>;
  const parts: string[] = [];
  if (typeof block.text === "string") parts.push(block.text);
  if (typeof block.code === "string") parts.push(block.code);
  if (typeof block.title === "string") parts.push(block.title);
  if (typeof block.caption === "string") parts.push(block.caption);
  if (typeof block.description === "string") parts.push(block.description);
  if (typeof block.heading === "string") parts.push(block.heading);
  if (typeof block.explanation === "string") parts.push(block.explanation);
  if (Array.isArray(block.children)) parts.push(collectPortableText(block.children));
  if (block.body) parts.push(collectPortableText(block.body));
  if (block.content) parts.push(collectPortableText(block.content));
  if (Array.isArray(block.markDefs)) parts.push(collectPortableText(block.markDefs));
  return parts.join(" ");
}

export function articlePlainText(article: {
  body?: Array<{ type: string; text?: string; code?: string }>;
  portableBody?: PortableBlock[];
  plainText?: string;
  title?: string;
  description?: string;
}): string {
  if (article.plainText?.trim()) return article.plainText;
  if (article.portableBody?.length) return collectPortableText(article.portableBody);
  const bodyText = (article.body ?? [])
    .map((block) => [block.text, block.code, "title" in block ? String((block as { title?: string }).title ?? "") : ""].filter(Boolean).join(" "))
    .join(" ");
  if (bodyText.trim()) return bodyText;
  return [article.title, article.description].filter(Boolean).join(" ");
}

export function readingTimeMinutes(article: Article): number {
  return readingTimeFromText(articlePlainText(article));
}
