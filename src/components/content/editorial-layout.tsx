import type { ReactNode } from "react";
import { DocsToc, type TocItem } from "@/components/docs/docs-toc";

export function EditorialLayout({
  children,
  sidebar,
  toc,
  promo,
  browseLabel,
}: {
  children: ReactNode;
  sidebar: ReactNode;
  toc?: TocItem[];
  promo?: ReactNode;
  browseLabel: string;
}) {
  const tocItems = toc ?? [];
  const showToc = tocItems.length >= 2;
  const showAside = showToc || Boolean(promo);

  return (
    <div className="docs-wrap py-8 md:py-10">
      <div className="lg:hidden">
        <details className="mb-4 rounded-lg border border-border bg-white">
          <summary className="cursor-pointer px-4 py-3 text-sm font-medium">{browseLabel}</summary>
          <div className="max-h-[50vh] overflow-y-auto border-t border-border px-3 py-3">{sidebar}</div>
        </details>
        {showToc ? (
          <details className="mb-6 rounded-lg border border-border bg-white">
            <summary className="cursor-pointer px-4 py-3 text-sm font-medium">On this page</summary>
            <div className="border-t border-border px-3 py-3">
              <DocsToc items={tocItems} promo={false} />
            </div>
          </details>
        ) : null}
      </div>
      <div className="grid items-start gap-8 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_200px] xl:gap-10">
        <aside className="hidden self-start lg:sticky lg:top-[calc(var(--header-height)+16px)] lg:block lg:max-h-[calc(100dvh-var(--header-height)-32px)] lg:overflow-y-auto">
          {sidebar}
        </aside>
        <div className="min-w-0">{children}</div>
        <aside className="hidden self-start xl:sticky xl:top-[calc(var(--header-height)+16px)] xl:block xl:max-h-[calc(100dvh-var(--header-height)-32px)] xl:overflow-y-auto">
          {showAside ? <DocsToc items={showToc ? tocItems : []} promo={promo ?? false} /> : null}
        </aside>
      </div>
    </div>
  );
}
