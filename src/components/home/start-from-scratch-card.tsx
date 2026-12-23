"use client";

import { ArrowRight, Table2 } from "lucide-react";
import { scrollToGenerator } from "@/lib/motion";

export function StartFromScratchCard() {
  return (
    <a
      href="#generator"
      className="group flex h-full gap-3.5 rounded-lg border border-border bg-white p-5 transition-colors duration-150 hover:border-brand/50 hover:shadow-[0_0_0_1px_rgb(239_68_68_/_0.12)] focus-visible:border-brand"
      onClick={(event) => {
        event.preventDefault();
        scrollToGenerator();
      }}
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand-dark">
        <Table2 className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2">
          <span className="text-[18px] font-semibold tracking-tight">Start from scratch</span>
          <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand-dark" />
        </span>
        <span className="mt-1 block text-[13px] leading-5 text-muted-foreground">
          Jump back to the editor. Your current table is left as-is.
        </span>
      </span>
    </a>
  );
}
