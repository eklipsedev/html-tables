import { Check, ShieldCheck } from "lucide-react";
import { SpreadsheetHeroGrid } from "@/components/brand/illustrations";

export function HeroIntro() {
  return (
    <section className="relative overflow-hidden py-5 md:py-6" data-site-chrome>
      <SpreadsheetHeroGrid className="hidden md:block" />
      <div className="relative flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-2">
          <div className="eyebrow">
            <span className="font-mono">{"<"}table{">"}</span> Free online tool
          </div>
          <h1 className="text-[32px] leading-tight font-semibold tracking-[-0.03em] text-foreground md:text-[38px]">
            HTML Table Generator
          </h1>
          <p className="max-w-xl text-[15px] leading-6 text-muted-foreground md:text-base">
            Create and customize responsive HTML tables. Paste spreadsheet data, import a CSV, or start from scratch.
          </p>
        </div>
        <ul className="relative z-10 flex flex-wrap gap-x-4 gap-y-2 rounded-md bg-background/80 text-[13px] text-muted-foreground backdrop-blur-[2px] lg:justify-end lg:px-2 lg:py-1">
          <li className="inline-flex items-center gap-1.5">
            <Check className="size-3.5 text-brand-dark" aria-hidden="true" />
            Free to use
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Check className="size-3.5 text-brand-dark" aria-hidden="true" />
            No signup required
          </li>
          <li className="inline-flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 text-brand-dark" aria-hidden="true" />
            Private by default
          </li>
        </ul>
      </div>
    </section>
  );
}
