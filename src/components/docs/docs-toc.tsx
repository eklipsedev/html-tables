"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "cn";

export type TocItem = { id: string; text: string; level?: 2 | 3 };

export function DocsToc({
  items,
  promo,
}: {
  items: TocItem[];
  promo?: ReactNode;
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const id = visible[0]?.target.id;
        if (id) setActive(id);
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: [0.15, 0.4, 0.75] },
    );

    for (const heading of headings) observer.observe(heading);
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0 && !promo) return null;

  return (
    <nav aria-label="On this page" data-testid="docs-toc">
      {items.length >= 2 ? (
        <>
          <p className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">On this page</p>
          <ul className="relative mt-2 space-y-0.5 border-l border-border text-[13px]">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={cn(
                    "relative block py-1 pr-2 hover:text-foreground",
                    item.level === 3 ? "pl-5" : "pl-3",
                    active === item.id
                      ? "font-medium text-foreground before:absolute before:top-1 before:bottom-1 before:left-[-1px] before:w-0.5 before:rounded-full before:bg-brand"
                      : "text-muted-foreground",
                  )}
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {promo === undefined ? (
        <div className={cn("rounded-lg border border-border bg-white p-4", items.length >= 2 && "mt-6")}>
          <p className="text-sm font-semibold">Build your own table</p>
          <p className="mt-1 text-[13px] leading-5 text-muted-foreground">
            Create and customize HTML tables with our free visual generator.
          </p>
          <Link href="/#generator" className="mt-3 inline-flex text-[13px] font-medium text-brand-dark hover:underline">
            Open Generator →
          </Link>
        </div>
      ) : (
        <div className={cn(items.length >= 2 && "mt-6")}>{promo}</div>
      )}
    </nav>
  );
}
