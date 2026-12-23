"use client";

import { createContext, useContext, type ReactNode } from "react";
import { List, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { DocsToc, type TocItem } from "@/components/docs/docs-toc";
import { shouldShowArticleToc } from "@/lib/article-toc";

const MobileDocNavContext = createContext<ReactNode>(null);

export function MobileDocNavProvider({ value, children }: { value: ReactNode; children: ReactNode }) {
  return <MobileDocNavContext.Provider value={value}>{children}</MobileDocNavContext.Provider>;
}

export function MobileDocNavSlot() {
  const nav = useContext(MobileDocNavContext);
  if (!nav) return null;
  return <div className="article-mobile-nav min-[1400px]:hidden">{nav}</div>;
}

export function MobileDocNav({
  browseLabel,
  browse,
  toc,
  minimumSections = 2,
}: {
  browseLabel: string;
  browse: ReactNode;
  toc?: TocItem[];
  minimumSections?: number;
}) {
  const tocItems = toc ?? [];
  const showToc = shouldShowArticleToc(
    tocItems.map((item) => ({
      id: item.id,
      text: item.text,
      label: "label" in item && item.label ? item.label : item.text,
      level: item.level === 3 ? 3 : 2,
    })),
    minimumSections,
  );

  return (
    <div className="mt-6 flex gap-2">
      <div className="min-w-0 flex-1 lg:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" className="h-11 w-full justify-center gap-2 text-[13px]">
            <Menu className="size-4" />
            {browseLabel}
          </Button>
        </SheetTrigger>
        <SheetContent
          side="bottom"
          className="max-h-[85dvh] gap-0 rounded-t-xl p-0 pb-[env(safe-area-inset-bottom)]"
        >
          <SheetHeader className="border-b border-border px-4 py-4">
            <SheetTitle className="pr-10 text-left">{browseLabel}</SheetTitle>
          </SheetHeader>
          <div className="overflow-y-auto px-4 py-3">{browse}</div>
        </SheetContent>
      </Sheet>
      </div>
      {showToc ? (
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="h-11 min-w-0 flex-1 justify-center gap-2 text-[13px]">
              <List className="size-4" />
              On this page
            </Button>
          </SheetTrigger>
          <SheetContent
            side="bottom"
            className="max-h-[85dvh] gap-0 rounded-t-xl p-0 pb-[env(safe-area-inset-bottom)]"
          >
            <SheetHeader className="border-b border-border px-4 py-4">
              <SheetTitle className="pr-10 text-left">On this page</SheetTitle>
            </SheetHeader>
            <div className="overflow-y-auto px-4 py-3">
              <DocsToc items={tocItems} minimumSections={minimumSections} />
            </div>
          </SheetContent>
        </Sheet>
      ) : null}
    </div>
  );
}
