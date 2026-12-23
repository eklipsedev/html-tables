import type { ReactNode } from "react";
import { DocsToc, type TocItem } from "@/components/docs/docs-toc";
import { MobileDocNav, MobileDocNavProvider } from "@/components/docs/mobile-doc-nav";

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
    <MobileDocNavProvider
      value={<MobileDocNav browseLabel={browseLabel} browse={sidebar} toc={tocItems} />}
    >
      <div className="docs-wrap py-6 md:py-10">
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
    </MobileDocNavProvider>
  );
}
