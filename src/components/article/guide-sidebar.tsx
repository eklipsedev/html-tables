"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "cn";
import type { Article } from "@/lib/content/types";
import { groupArticlesByCategory } from "@/lib/content/article-taxonomy";

export function GuideSidebar({
  articles,
  currentHref,
}: {
  articles: Article[];
  currentHref: string;
}) {
  const groups = groupArticlesByCategory(articles);
  const currentCategory = useMemo(
    () => groups.find((group) => group.articles.some((article) => `/blog/${article.slug}` === currentHref))?.category.slug,
    [groups, currentHref],
  );
  const [openSlugs, setOpenSlugs] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    if (currentCategory) initial.add(currentCategory);
    if (groups.length <= 2) groups.forEach((group) => initial.add(group.category.slug));
    return initial;
  });
  const [seenCategory, setSeenCategory] = useState(currentCategory);
  if (currentCategory && currentCategory !== seenCategory) {
    setSeenCategory(currentCategory);
    if (!openSlugs.has(currentCategory)) {
      const next = new Set(openSlugs);
      next.add(currentCategory);
      setOpenSlugs(next);
    }
  }
  const activeRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const node = activeRef.current;
    const container = node?.closest(".docs-aside");
    if (!node) return;
    if (container instanceof HTMLElement) {
      const containerRect = container.getBoundingClientRect();
      const nodeRect = node.getBoundingClientRect();
      if (nodeRect.bottom > containerRect.bottom) {
        container.scrollTop += nodeRect.bottom - containerRect.bottom + 8;
      } else if (nodeRect.top < containerRect.top) {
        container.scrollTop -= containerRect.top - nodeRect.top + 8;
      }
      return;
    }
    node.scrollIntoView({ block: "nearest" });
  }, [currentHref]);

  return (
    <nav aria-label="Blog guides" className="guide-sidebar" data-testid="docs-sidebar">
      <Link
        href="/blog"
        className={cn(
          "mb-5 inline-flex items-center gap-1.5 text-[13.5px] font-medium hover:text-brand-dark",
          currentHref === "/blog" ? "text-brand-dark" : "text-foreground",
        )}
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        All guides
      </Link>
      <div className="space-y-5">
        {groups.map((group) => {
          const open = openSlugs.has(group.category.slug);
          return (
            <details
              key={group.category.slug}
              className="group/cat"
              open={open}
              onToggle={(event) => {
                const nextOpen = event.currentTarget.open;
                setOpenSlugs((current) => {
                  const next = new Set(current);
                  if (nextOpen) next.add(group.category.slug);
                  else next.delete(group.category.slug);
                  return next;
                });
              }}
            >
              <summary className="guide-sidebar__summary">
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="text-[10px] text-muted-foreground group-open/cat:rotate-90">
                    ▸
                  </span>
                  {group.category.title}
                </span>
              </summary>
              <ul className="mt-2 space-y-0.5">
                {group.articles.map((article) => {
                  const href = `/blog/${article.slug}`;
                  const active = href === currentHref;
                  return (
                    <li key={article.slug}>
                      <Link
                        ref={active ? activeRef : undefined}
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={cn("guide-sidebar__link", active && "guide-sidebar__link--active")}
                      >
                        {article.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </details>
          );
        })}
      </div>
    </nav>
  );
}
