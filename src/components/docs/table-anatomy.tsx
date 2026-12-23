"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { cn } from "cn";
import { CopyButton } from "@/components/article/copy-button";
import { AnatomyPreview } from "@/components/docs/anatomy-preview";
import {
  ANATOMY_ELEMENT_COPY,
  ANATOMY_ELEMENTS,
  ANATOMY_HTML,
  ANATOMY_HTML_LINES,
  type AnatomyElement,
} from "@/lib/content/anatomy-example";
import { formatTagName, type TagSlug } from "@/lib/content/tag-catalog";
import { escapeCode, highlightLite } from "@/lib/syntax-lite";

const SELECTABLE = ANATOMY_ELEMENTS;

export function TableAnatomy({
  summaries = {},
  compact = false,
  initial = "table",
  currentSlug,
}: {
  summaries?: Partial<Record<TagSlug, string>>;
  compact?: boolean;
  initial?: AnatomyElement;
  currentSlug?: string;
}) {
  const [selected, setSelected] = useState<AnatomyElement>(initial);
  const [hovered, setHovered] = useState<AnatomyElement | null>(null);
  const [mode, setMode] = useState<"preview" | "html">("preview");
  const highlight = hovered ?? selected;
  const selectedTag = SELECTABLE.includes(selected) ? (selected as TagSlug) : "table";
  const copy = ANATOMY_ELEMENT_COPY[selectedTag];
  const summary = summaries[selectedTag] ?? copy.summary;

  const html = useMemo(() => highlightLite(ANATOMY_HTML, "html") ?? escapeCode(ANATOMY_HTML), []);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[10px] border border-border bg-white",
        compact ? "" : "lg:grid lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.42fr)]",
      )}
      data-testid="table-anatomy"
    >
      <div className={cn("min-w-0 p-4 md:p-5", !compact && "lg:border-r lg:border-border")}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex rounded-md border border-border bg-muted p-0.5" role="tablist" aria-label="Anatomy view">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "preview"}
              className={cn(
                "rounded-[5px] px-3 py-1.5 text-[13px] font-medium",
                mode === "preview" ? "bg-white text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
              )}
              onClick={() => setMode("preview")}
            >
              Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "html"}
              className={cn(
                "rounded-[5px] px-3 py-1.5 text-[13px] font-medium",
                mode === "html" ? "bg-white text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
              )}
              onClick={() => setMode("html")}
            >
              HTML
            </button>
          </div>
          {mode === "html" ? <CopyButton value={ANATOMY_HTML} label="Copy" /> : null}
        </div>
        {mode === "preview" ? (
          <AnatomyPreview
            highlight={highlight}
            compact={compact}
            interactive
            onSelect={setSelected}
            onPreview={setHovered}
          />
        ) : (
          <pre className="overflow-x-auto rounded-md bg-code p-4 font-mono text-[13px] leading-6 text-zinc-100 md:p-5">
            <code>
              {ANATOMY_HTML_LINES.map((line, index) => {
                const active = line.elements.includes(selectedTag);
                return (
                  <span
                    key={`${line.text}-${index}`}
                    className={cn("block rounded-sm px-1", active && "bg-brand/20 ring-1 ring-inset ring-brand/60")}
                    dangerouslySetInnerHTML={{ __html: highlightLite(line.text, "html") ?? escapeCode(line.text) }}
                  />
                );
              })}
            </code>
          </pre>
        )}
        <p className="sr-only">{html ? "HTML source is available in the HTML tab." : null}</p>
      </div>
      <div className={cn("min-w-0 border-t border-border p-4 md:p-5", !compact && "lg:border-t-0")}>
        <p className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">Select an element</p>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="HTML table elements">
          {SELECTABLE.map((element) => {
            const isSelected = selected === element;
            return (
              <button
                key={element}
                type="button"
                id={`anatomy-${element}`}
                aria-pressed={isSelected}
                data-testid={`anatomy-select-${element}`}
                className={cn(
                  "h-8 rounded-md border px-2.5 font-mono text-[13px] leading-none motion-safe:transition-colors md:h-9 md:px-3",
                  isSelected
                    ? "border-brand bg-brand-soft font-medium text-brand-dark"
                    : "border-border bg-[#f4f4f5] text-foreground hover:border-brand/40 hover:bg-brand-soft/70",
                )}
                onClick={() => setSelected(element)}
                onMouseEnter={() => setHovered(element)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(element)}
                onBlur={() => setHovered(null)}
              >
                {formatTagName(element)}
              </button>
            );
          })}
        </div>
        <div
          className="mt-4 min-h-[8.75rem] rounded-md bg-[#f7f8fa] p-4"
          data-testid="anatomy-details"
          aria-live="polite"
        >
          <p className="font-mono text-[17px] font-semibold tracking-tight text-foreground">{formatTagName(selectedTag)}</p>
          <p className="mt-1 text-[15px] font-semibold text-foreground">{copy.title}</p>
          <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{summary}</p>
          {currentSlug === selectedTag ? (
            <p className="mt-3 text-[13px] font-medium text-muted-foreground">View syntax</p>
          ) : (
            <Link
              href={`/tags/${selectedTag}`}
              className="mt-3 inline-flex text-[13px] font-medium text-brand-dark hover:underline"
            >
              View {formatTagName(selectedTag)} documentation →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
