import type { ReactNode } from "react";
import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { DocsToc, type TocItem } from "@/components/docs/docs-toc";

export function DocsLayout({
  children,
  sidebarItems,
  activeSlug,
  currentHref,
  toc,
}: {
  children: ReactNode;
  sidebarItems: Array<{ slug: string }>;
  activeSlug?: string;
  currentHref: string;
  toc?: TocItem[];
}) {
  return (
    <div className="docs-wrap py-8 md:py-10">
      <div className="lg:hidden">
        <details className="mb-4 rounded-lg border border-border bg-white">
          <summary className="cursor-pointer px-4 py-3 text-sm font-medium">Browse HTML Tags</summary>
          <div className="max-h-[50vh] overflow-y-auto border-t border-border px-3 py-3">
            <DocsSidebar items={sidebarItems} activeSlug={activeSlug} currentHref={currentHref} />
          </div>
        </details>
        {toc && toc.length > 0 ? (
          <details className="mb-6 rounded-lg border border-border bg-white">
            <summary className="cursor-pointer px-4 py-3 text-sm font-medium">On this page</summary>
            <div className="border-t border-border px-3 py-3">
              <DocsToc items={toc} />
            </div>
          </details>
        ) : null}
      </div>
      <div className="grid items-start gap-8 xl:grid-cols-[220px_minmax(0,1fr)_200px] lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden self-start lg:sticky lg:top-[calc(var(--header-height)+16px)] lg:block lg:max-h-[calc(100dvh-var(--header-height)-32px)] lg:overflow-y-auto">
          <DocsSidebar items={sidebarItems} activeSlug={activeSlug} currentHref={currentHref} />
        </aside>
        <div className="min-w-0">{children}</div>
        <aside className="hidden self-start xl:sticky xl:top-[calc(var(--header-height)+16px)] xl:block xl:max-h-[calc(100dvh-var(--header-height)-32px)] xl:overflow-y-auto">
          {toc && toc.length > 0 ? <DocsToc items={toc} /> : null}
        </aside>
      </div>
    </div>
  );
}
