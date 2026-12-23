"use client";

import { ArrowUp } from "lucide-react";
import { getScrollBehavior } from "@/lib/motion";

export function BackToTop() {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-1.5 text-[13px] text-zinc-400 transition-colors duration-150 hover:text-white"
      onClick={() => window.scrollTo({ top: 0, behavior: getScrollBehavior() })}
    >
      Back to top
      <ArrowUp className="size-3.5" />
    </button>
  );
}
