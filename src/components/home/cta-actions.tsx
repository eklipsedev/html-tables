"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { prefersReducedMotion, scrollToGenerator } from "@/lib/motion";
import { useGeneratorStore } from "@/stores/generator-store";

export function CtaActions({
  primaryLabel = "Open Table Generator",
  primaryHref = "/#generator",
  secondaryLabel = "Import CSV",
  secondaryHref = "/convert/csv-to-html-table",
}: {
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const setImportOpen = useGeneratorStore((state) => state.setImportOpen);
  const primaryIsGenerator = primaryHref === "/#generator" || primaryHref === "/";
  const secondaryIsCsv = secondaryHref.includes("csv-to-html-table");

  if (!onHome) {
    return (
      <div className="mt-5 flex flex-col gap-3 min-[360px]:flex-row min-[360px]:flex-wrap min-[360px]:items-center">
        <Button asChild className="h-12 min-h-12 w-full px-5 whitespace-nowrap bg-white text-foreground hover:bg-zinc-100 min-[360px]:h-11 min-[360px]:min-h-11 min-[360px]:w-auto">
          <Link href={primaryHref}>{/[→↑]$/.test(primaryLabel) ? primaryLabel : `${primaryLabel} →`}</Link>
        </Button>
        <Button asChild variant="outline" className="h-12 min-h-12 w-full border-white/40 bg-transparent px-5 whitespace-nowrap text-white hover:bg-white/10 hover:text-white min-[360px]:h-11 min-[360px]:min-h-11 min-[360px]:w-auto">
          <Link href={secondaryHref}>{secondaryLabel}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-5 flex flex-col gap-3 min-[360px]:flex-row min-[360px]:flex-wrap min-[360px]:items-center">
      <Button
        className="h-12 min-h-12 w-full px-5 whitespace-nowrap bg-white text-foreground hover:bg-zinc-100 min-[360px]:h-11 min-[360px]:min-h-11 min-[360px]:w-auto"
        onClick={() => {
          if (!primaryIsGenerator) {
            window.location.href = primaryHref;
            return;
          }
          scrollToGenerator();
          window.setTimeout(() => document.getElementById("generator")?.focus(), prefersReducedMotion() ? 0 : 220);
        }}
      >
        {primaryLabel} ↑
      </Button>
      <Button
        variant="outline"
        className="h-12 min-h-12 w-full border-white/40 bg-transparent px-5 whitespace-nowrap text-white hover:bg-white/10 hover:text-white min-[360px]:h-11 min-[360px]:min-h-11 min-[360px]:w-auto"
        onClick={() => {
          if (!secondaryIsCsv) {
            window.location.href = secondaryHref;
            return;
          }
          scrollToGenerator();
          window.setTimeout(() => setImportOpen(true), prefersReducedMotion() ? 0 : 220);
        }}
      >
        {secondaryLabel}
      </Button>
    </div>
  );
}
