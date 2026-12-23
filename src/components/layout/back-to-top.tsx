"use client";

import { ArrowUp } from "lucide-react";
import { getScrollBehavior } from "@/lib/motion";

export function BackToTop() {
  return (
    <button
      type="button"
      aria-label="Back to top"
      className="inline-flex size-11 items-center justify-center gap-1.5 rounded-full border border-white/15 text-zinc-300 transition-colors duration-150 hover:border-white/30 hover:text-white sm:h-11 sm:w-auto sm:rounded-md sm:border-transparent sm:px-1.5"
      onClick={() => {
        window.scrollTo({ top: 0, behavior: getScrollBehavior() });
        const main = document.getElementById("main-content");
        main?.focus({ preventScroll: true });
      }}
    >
      <span className="hidden text-[13px] sm:inline">Back to top</span>
      <ArrowUp className="size-4" aria-hidden="true" />
    </button>
  );
}
