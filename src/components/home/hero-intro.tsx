import { SpreadsheetHeroGrid } from "@/components/brand/illustrations";

export function HeroIntro() {
  return (
    <section className="relative overflow-hidden py-3 md:py-6" data-site-chrome>
      <SpreadsheetHeroGrid className="hidden lg:block" />
      <div className="relative max-w-2xl space-y-1.5 md:space-y-2">
        <div className="eyebrow text-[10px] md:text-[11px]">
          <span className="font-mono">{"<"}table{">"}</span> Free online tool
        </div>
        <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.03em] text-foreground sm:text-[32px] md:text-[38px]">
          HTML Table Generator
        </h1>
        <p className="max-w-xl text-[14px] leading-5 text-muted-foreground md:text-base md:leading-6">
          <span className="md:hidden">Create responsive HTML tables. Paste spreadsheet data, import a CSV, or start from scratch.</span>
          <span className="hidden md:inline">Create and customize responsive HTML tables. Paste spreadsheet data, import a CSV, or start from scratch.</span>
        </p>
      </div>
    </section>
  );
}
