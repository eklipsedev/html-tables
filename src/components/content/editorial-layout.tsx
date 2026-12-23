import type { ReactNode } from "react";
import { DocsToc, type TocItem } from "@/components/docs/docs-toc";
import { MobileDocNav, MobileDocNavProvider } from "@/components/docs/mobile-doc-nav";
import { shouldShowArticleToc } from "@/lib/article-toc";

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
  const showToc = shouldShowArticleToc(tocItems.map((item) => ({
    id: item.id,
    text: item.text,
    label: "label" in item && item.label ? item.label : item.text,
    level: item.level === 3 ? 3 : 2,
  })), 3);
  const showAside = showToc || Boolean(promo);

  return (
    <MobileDocNavProvider
      value={<MobileDocNav browseLabel={browseLabel} browse={sidebar} toc={tocItems} minimumSections={3} />}
    >
      <div className="docs-wrap article-page py-6 md:py-10">
        <div className={showAside ? "docs-page-grid" : "docs-page-grid docs-page-grid--two"}>
          <aside className="docs-aside hidden lg:block">{sidebar}</aside>
          <div className="article-column min-w-0">{children}</div>
          {showAside ? (
            <aside className="docs-aside hidden min-[1400px]:block">
              <DocsToc items={showToc ? tocItems : []} promo={promo ?? false} minimumSections={3} />
            </aside>
          ) : null}
        </div>
      </div>
    </MobileDocNavProvider>
  );
}
