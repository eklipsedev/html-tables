import type { ReactNode } from "react";
import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { DocsToc, type TocItem } from "@/components/docs/docs-toc";
import { MobileDocNav, MobileDocNavProvider } from "@/components/docs/mobile-doc-nav";

export function DocsLayout({
  children,
  sidebarItems,
  activeSlug,
  currentHref,
  toc,
  browseLabel = "Browse tags",
}: {
  children: ReactNode;
  sidebarItems: Array<{ slug: string }>;
  activeSlug?: string;
  currentHref: string;
  toc?: TocItem[];
  browseLabel?: string;
}) {
  return (
    <MobileDocNavProvider
      value={
        <MobileDocNav
          browseLabel={browseLabel}
          browse={<DocsSidebar items={sidebarItems} activeSlug={activeSlug} currentHref={currentHref} />}
          toc={toc}
        />
      }
    >
      <div className="docs-wrap py-6 md:py-10">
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
    </MobileDocNavProvider>
  );
}
