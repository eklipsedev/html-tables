import { uniqueHeadingId } from "@/lib/heading-id";
import type { PortableBlock } from "@/lib/content/types";

export type ArticleTocItem = {
  id: string;
  text: string;
  label: string;
  level: 2 | 3;
};

export type ArticleTocSection = ArticleTocItem & {
  children: ArticleTocItem[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function portableBlockText(block: PortableBlock | Record<string, unknown>): string {
  const children = Array.isArray(block.children) ? block.children : [];
  return children
    .map((child) => (isRecord(child) && typeof child.text === "string" ? child.text : ""))
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

function headingLabel(block: PortableBlock, text: string): string {
  if (typeof block.tocLabel === "string" && block.tocLabel.trim()) {
    return block.tocLabel.trim();
  }
  return text;
}

export function applyTocLabels(
  items: ArticleTocItem[],
  labels?: Array<{ heading?: string; label?: string } | null> | null,
): ArticleTocItem[] {
  if (!labels?.length) return items;
  const map = new Map(
    labels
      .filter((item): item is { heading: string; label: string } => Boolean(item?.heading && item.label))
      .map((item) => [item.heading.replace(/\s+/g, " ").trim().toLowerCase(), item.label.trim()]),
  );
  return items.map((item) => {
    const mapped = map.get(item.text.toLowerCase());
    return mapped ? { ...item, label: mapped } : item;
  });
}

export function portableHeadings(blocks: PortableBlock[]): ArticleTocItem[] {
  const used = new Set<string>();
  const seen = new Set<string>();
  return blocks.flatMap((block) => {
    if (block._type !== "block" || (block.style !== "h2" && block.style !== "h3")) return [];
    const text = portableBlockText(block);
    if (!text) return [];
    const preferred = typeof block.headingId === "string" ? block.headingId : undefined;
    const id = uniqueHeadingId(text, used, preferred);
    const key = `${id}:${text.toLowerCase()}`;
    if (seen.has(key)) return [];
    seen.add(key);
    return [
      {
        id,
        text,
        label: headingLabel(block, text),
        level: block.style === "h3" ? 3 : 2,
      },
    ];
  });
}

export function groupTocSections(items: ArticleTocItem[]): ArticleTocSection[] {
  const sections: ArticleTocSection[] = [];
  for (const item of items) {
    if (item.level !== 3) {
      sections.push({ ...item, children: [] });
      continue;
    }
    const parent = sections.at(-1);
    if (parent) {
      parent.children.push(item);
    } else {
      sections.push({ ...item, children: [] });
    }
  }
  return sections;
}

export function tocSectionCount(items: ArticleTocItem[]): number {
  const h2Count = items.filter((item) => item.level === 2).length;
  return h2Count > 0 ? h2Count : items.length;
}

export function shouldShowArticleToc(items: ArticleTocItem[], minimum = 3): boolean {
  return tocSectionCount(items) >= minimum;
}

export function activeTocSectionId(items: ArticleTocItem[], activeId: string): string {
  const sections = groupTocSections(items);
  for (const section of sections) {
    if (section.id === activeId) return section.id;
    if (section.children.some((child) => child.id === activeId)) return section.id;
  }
  return sections[0]?.id ?? activeId;
}
