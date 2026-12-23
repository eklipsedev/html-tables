"use client";

import { useEffect, useRef } from "react";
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
  const activeRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest" });
  }, [currentHref]);

  return (
    <nav aria-label="Blog guides" className="text-[13px]" data-testid="docs-sidebar">
      <Link
        href="/blog"
        className={cn(
          "mb-4 inline-flex items-center gap-1.5 font-medium hover:text-brand-dark",
          currentHref === "/blog" ? "text-brand-dark" : "text-foreground",
        )}
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        All guides
      </Link>
      <div className="space-y-4">
        {groups.map((group) => {
          const containsCurrent = group.articles.some((article) => `/blog/${article.slug}` === currentHref);
          return (
            <details key={group.category.slug} className="group/cat" open={containsCurrent || groups.length <= 2}>
              <summary className="cursor-pointer list-none font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase [&::-webkit-details-marker]:hidden">
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="text-[10px] group-open/cat:rotate-90">
                    ▸
                  </span>
                  {group.category.title}
                </span>
              </summary>
              <ul className="mt-1 space-y-0.5">
                {group.articles.map((article) => {
                  const href = `/blog/${article.slug}`;
                  const active = href === currentHref;
                  return (
                    <li key={article.slug}>
                      <Link
                        ref={active ? activeRef : undefined}
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative block rounded-md py-1.5 pr-2 pl-3",
                          active
                            ? "bg-brand-soft font-medium text-brand-dark before:absolute before:inset-y-1 before:left-0 before:w-0.5 before:rounded-full before:bg-brand"
                            : "text-secondary-foreground hover:bg-muted",
                        )}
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
