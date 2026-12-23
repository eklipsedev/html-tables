"use client";

import { useGeneratorStore, type MobileMode } from "@/stores/generator-store";
import { cn } from "cn";

const MODES: Array<{ id: MobileMode; label: string }> = [
  { id: "edit", label: "Edit" },
  { id: "style", label: "Style" },
  { id: "preview", label: "Preview" },
  { id: "code", label: "Code" },
];

export function MobileModeSwitcher() {
  const mobileMode = useGeneratorStore((state) => state.mobileMode);
  const setMobileMode = useGeneratorStore((state) => state.setMobileMode);

  return (
    <div
      className="grid grid-cols-4 rounded-lg border border-border bg-white p-0.5 lg:hidden"
      role="tablist"
      aria-label="Generator views"
    >
      {MODES.map((mode, index) => {
        const selected = mobileMode === mode.id;
        return (
          <button
            key={mode.id}
            type="button"
            role="tab"
            id={`generator-tab-${mode.id}`}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            className={cn(
              "min-h-11 rounded-md px-1 text-[13px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-brand/50",
              selected ? "bg-brand-action text-white" : "text-muted-foreground hover:text-foreground",
            )}
            onClick={() => setMobileMode(mode.id)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
              event.preventDefault();
              const next = event.key === "ArrowRight" ? (index + 1) % MODES.length : (index - 1 + MODES.length) % MODES.length;
              setMobileMode(MODES[next]!.id);
            }}
            data-testid={`mode-${mode.id}`}
          >
            {mode.label}
          </button>
        );
      })}
    </div>
  );
}
