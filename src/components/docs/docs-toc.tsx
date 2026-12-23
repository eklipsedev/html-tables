"use client";

import type { ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "cn";
import {
  activeTocSectionId,
  groupTocSections,
  shouldShowArticleToc,
  type ArticleTocItem,
} from "@/lib/article-toc";

export type TocItem = ArticleTocItem | { id: string; text: string; label?: string; level?: 2 | 3 };

function normalize(items: TocItem[]): ArticleTocItem[] {
  return items.map((item) => ({
    id: item.id,
    text: item.text,
    label: "label" in item && item.label ? item.label : item.text,
    level: item.level === 3 ? 3 : 2,
  }));
}

function scrollChildIntoContainer(container: HTMLElement, child: HTMLElement) {
  const containerRect = container.getBoundingClientRect();
  const childRect = child.getBoundingClientRect();
  if (childRect.bottom > containerRect.bottom) {
    container.scrollTop += childRect.bottom - containerRect.bottom + 8;
  } else if (childRect.top < containerRect.top) {
    container.scrollTop -= containerRect.top - childRect.top + 8;
  }
}

export function DocsToc({
  items,
  promo,
  minimumSections = 2,
}: {
  items: TocItem[];
  promo?: ReactNode;
  minimumSections?: number;
}) {
  const normalized = useMemo(() => normalize(items), [items]);
  const showToc = shouldShowArticleToc(normalized, minimumSections);
  const sections = useMemo(() => groupTocSections(normalized), [normalized]);
  const [active, setActive] = useState(normalized[0]?.id ?? "");
  const navRef = useRef<HTMLElement>(null);
  const activeRef = useRef<HTMLAnchorElement>(null);
  const expandedId = activeTocSectionId(normalized, active);

  useEffect(() => {
    if (!showToc) return;
    const headings = normalized
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (headings.length === 0) return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        }
        const ordered = normalized.find((item) => visible.has(item.id));
        if (ordered) {
          setActive(ordered.id);
          return;
        }
        const offset = 96;
        let current = normalized[0]?.id ?? "";
        for (const item of normalized) {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= offset) current = item.id;
        }
        if (current) setActive(current);
      },
      { rootMargin: "-88px 0px -62% 0px", threshold: [0, 0.15, 0.4, 0.75, 1] },
    );

    for (const heading of headings) observer.observe(heading);
    function onHash() {
      const hash = window.location.hash.slice(1);
      if (normalized.some((item) => item.id === hash)) setActive(hash);
    }
    window.addEventListener("hashchange", onHash);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHash);
    };
  }, [normalized, showToc]);

  useEffect(() => {
    const container = navRef.current;
    const child = activeRef.current;
    if (!container || !child) return;
    scrollChildIntoContainer(container, child);
  }, [active, expandedId]);

  if (!showToc && !promo) return null;

  return (
    <nav ref={navRef} aria-label="On this page" data-testid="docs-toc" className="docs-toc">
      {showToc ? (
        <>
          <p className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">On this page</p>
          <ul className="docs-toc__list">
            {sections.map((section) => {
              const expanded = section.id === expandedId && section.children.length > 0;
              const sectionActive = active === section.id;
              return (
                <li key={section.id}>
                  <a
                    ref={sectionActive ? activeRef : undefined}
                    href={`#${section.id}`}
                    className={cn("docs-toc__link", sectionActive && "docs-toc__link--active")}
                  >
                    {section.label}
                  </a>
                  {expanded ? (
                    <ul className="docs-toc__sub">
                      {section.children.map((child) => {
                        const childActive = active === child.id;
                        return (
                          <li key={child.id}>
                            <a
                              ref={childActive ? activeRef : undefined}
                              href={`#${child.id}`}
                              className={cn("docs-toc__link docs-toc__link--child", childActive && "docs-toc__link--active")}
                            >
                              {child.label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </>
      ) : null}
      {promo ? <div className={cn(showToc && "mt-6")}>{promo}</div> : null}
    </nav>
  );
}
