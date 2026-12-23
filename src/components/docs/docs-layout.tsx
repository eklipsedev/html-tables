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
          minimumSections={2}
        />
      }
    >
      <div className="docs-wrap py-6 md:py-10">
        <div className="docs-page-grid">
          <aside className="docs-aside hidden lg:block">
            <DocsSidebar items={sidebarItems} activeSlug={activeSlug} currentHref={currentHref} />
          </aside>
          <div className="min-w-0">{children}</div>
          <aside className="docs-aside hidden min-[1400px]:block">
            {toc && toc.length > 0 ? <DocsToc items={toc} minimumSections={2} /> : null}
          </aside>
        </div>
      </div>
    </MobileDocNavProvider>
  );
}
