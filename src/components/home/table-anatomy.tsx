"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { AnatomyPreview } from "@/components/docs/anatomy-preview";
import type { AnatomyElement } from "@/lib/content/anatomy-example";

export type AnatomyHighlight = AnatomyElement | null;

export function CodeTermLink({
  href,
  label,
  tagged,
  onHighlight,
}: {
  href: string;
  label: string;
  tagged?: boolean;
  onHighlight: (value: AnatomyHighlight) => void;
}) {
  const value = label as AnatomyHighlight;
  return (
    <Link
      href={href}
      className="rounded-md border border-transparent bg-[#f4f4f5] px-2 py-1 font-mono text-[13px] text-foreground transition-colors duration-150 hover:border-brand/30 hover:bg-brand-soft hover:text-brand-dark focus-visible:border-brand"
      onMouseEnter={() => onHighlight(value)}
      onMouseLeave={() => onHighlight(null)}
      onFocus={() => onHighlight(value)}
      onBlur={() => onHighlight(null)}
    >
      {tagged ? (
        <>
          {"<"}
          {label}
          {">"}
        </>
      ) : (
        label
      )}
    </Link>
  );
}

export function InteractiveTableAnatomy({ highlight }: { highlight: AnatomyHighlight }) {
  return <AnatomyPreview highlight={highlight} compact />;
}

export function ReferenceExplorer({
  elements,
  attributes,
  properties,
  tagsHref,
  attributesHref,
  propertiesHref,
}: {
  elements: Array<{ slug: string }>;
  attributes: Array<{ slug: string }>;
  properties: Array<{ slug: string }>;
  tagsHref: string;
  attributesHref: string;
  propertiesHref: string;
}) {
  const [highlight, setHighlight] = useState<AnatomyHighlight>(null);
  const supported = new Set([
    "table",
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "colspan",
    "rowspan",
  ]);

  function onHighlight(value: AnatomyHighlight) {
    if (value && !supported.has(value)) {
      setHighlight(null);
      return;
    }
    setHighlight(value);
  }

  return (
    <div className="section-body overflow-hidden rounded-lg border border-border bg-white lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.95fr)]">
      <div className="divide-y divide-border px-5 md:px-6">
        <ReferenceGroup title="HTML Elements" href={tagsHref}>
          {elements.map((item) => (
            <CodeTermLink
              key={item.slug}
              href={`/tags/${item.slug}`}
              label={item.slug}
              tagged
              onHighlight={onHighlight}
            />
          ))}
        </ReferenceGroup>
        <ReferenceGroup title="HTML Attributes" href={attributesHref}>
          {attributes.map((item) => (
            <CodeTermLink
              key={item.slug}
              href={`/attributes/${item.slug}`}
              label={item.slug}
              onHighlight={onHighlight}
            />
          ))}
        </ReferenceGroup>
        <ReferenceGroup title="CSS Properties" href={propertiesHref}>
          {properties.map((item) => (
            <CodeTermLink
              key={item.slug}
              href={`/properties/${item.slug}`}
              label={item.slug}
              onHighlight={onHighlight}
            />
          ))}
        </ReferenceGroup>
      </div>
      <div className="flex items-center border-t border-border bg-[#f7f8fa] p-4 md:p-5 lg:border-t-0 lg:border-l">
        <InteractiveTableAnatomy highlight={highlight} />
      </div>
    </div>
  );
}

function ReferenceGroup({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <div className="py-5 first:pt-5 last:pb-5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[16px] font-semibold tracking-tight">{title}</h3>
        <Link href={href} className="shrink-0 text-[13px] font-medium text-brand-dark hover:underline">
          View all →
        </Link>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
