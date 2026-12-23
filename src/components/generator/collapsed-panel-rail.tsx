"use client";

import { Code2, PanelLeftOpen, PanelRightOpen, SlidersHorizontal } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "cn";

export function CollapsedPanelRail({
  panel,
  onShow,
}: {
  panel: "settings" | "code";
  onShow: () => void;
}) {
  const isCode = panel === "code";
  const label = isCode ? "Show code panel" : "Show table settings";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className={cn(
            "hidden h-full w-10 shrink-0 flex-col items-center justify-center gap-2 rounded-lg border py-3 text-[11px] font-medium shadow-[var(--shadow-panel)] lg:flex",
            isCode
              ? "border-zinc-800 bg-code text-zinc-400 hover:text-white"
              : "border-border bg-white text-muted-foreground hover:text-foreground",
          )}
          aria-label={label}
          data-testid={isCode ? "show-code-panel" : "show-settings-panel"}
          onClick={onShow}
        >
          {isCode ? <PanelRightOpen className="size-3.5" /> : <PanelLeftOpen className="size-3.5" />}
          {isCode ? <Code2 className="size-3.5" /> : <SlidersHorizontal className="size-3.5" />}
          <span className="mt-1 [writing-mode:vertical-rl] rotate-180 tracking-wide">{isCode ? "Code" : "Settings"}</span>
        </button>
      </TooltipTrigger>
      <TooltipContent side={isCode ? "left" : "right"}>{label}</TooltipContent>
    </Tooltip>
  );
}
