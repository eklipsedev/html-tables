"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Maximize2, Monitor, Smartphone, Tablet, X } from "lucide-react";
import { CodeBlockView } from "@/components/article/code-block";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

type Tab = "preview" | "html" | "css" | "combined";
type Viewport = "desktop" | "tablet" | "mobile";

const VIEWPORTS: Record<Viewport, { width: number; label: string; icon: typeof Monitor }> = {
  desktop: { width: 960, label: "Desktop", icon: Monitor },
  tablet: { width: 768, label: "Tablet", icon: Tablet },
  mobile: { width: 375, label: "Mobile", icon: Smartphone },
};

export function CodeExampleClient({
  title,
  description,
  html,
  css,
  combined,
  highlightedHtml,
  highlightedCss,
  highlightedCombined,
  previewDocument,
  exampleId,
  generatorCompatible,
  defaultTab = "preview",
  responsive = false,
  caption,
  allowFullscreen = true,
}: {
  title?: string;
  description?: string;
  html?: string;
  css?: string;
  combined?: string;
  highlightedHtml?: string;
  highlightedCss?: string;
  highlightedCombined?: string;
  previewDocument?: string;
  exampleId?: string;
  generatorCompatible?: boolean;
  defaultTab?: Tab;
  responsive?: boolean;
  caption?: string;
  allowFullscreen?: boolean;
}) {
  const tabs = (
    [
      previewDocument ? "preview" : null,
      html ? "html" : null,
      css ? "css" : null,
      combined ? "combined" : null,
    ] as const
  ).filter((tab): tab is Tab => Boolean(tab));
  const [tab, setTab] = useState<Tab>(tabs.includes(defaultTab) ? defaultTab : tabs[0] ?? "html");
  const [fullscreen, setFullscreen] = useState(false);
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const restoreFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!fullscreen) return;
    restoreFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      restoreFocus.current?.focus();
    };
  }, [fullscreen]);

  const previewWidth = VIEWPORTS[viewport].width;

  return (
    <section
      className={cn(
        "my-6 overflow-hidden rounded-lg border border-border bg-white",
        fullscreen && "fixed inset-3 z-50 my-0 flex flex-col shadow-2xl",
      )}
      data-testid="interactive-example"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-[#f7f8fa] px-3 py-2">
        <div className="min-w-0">
          {title ? <p className="text-sm font-semibold text-foreground">{title}</p> : null}
          {description ? <p className="text-[12px] text-muted-foreground">{description}</p> : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {generatorCompatible && exampleId ? (
            <Button asChild size="sm">
              <Link href={`/?example=${exampleId}`}>Open in Generator</Link>
            </Button>
          ) : null}
          {allowFullscreen ? (
            <Button
              size="sm"
              variant="outline"
              onClick={() => setFullscreen((value) => !value)}
              aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"}
            >
              {fullscreen ? <X /> : <Maximize2 />}
            </Button>
          ) : null}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3" role="tablist" aria-label="Example format">
        <div className="flex gap-1">
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              className={cn(
                "relative px-3 py-2 text-[13px] font-medium capitalize",
                tab === item ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
              onClick={() => setTab(item)}
            >
              {item === "html" ? "HTML" : item === "css" ? "CSS" : item[0]!.toUpperCase() + item.slice(1)}
              {tab === item ? <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-brand" /> : null}
            </button>
          ))}
        </div>
        {tab === "preview" && responsive ? (
          <div className="flex items-center gap-1 py-1" role="group" aria-label="Preview width">
            {(Object.keys(VIEWPORTS) as Viewport[]).map((mode) => {
              const Icon = VIEWPORTS[mode].icon;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={viewport === mode}
                  aria-label={VIEWPORTS[mode].label}
                  className={cn(
                    "rounded-md p-1.5",
                    viewport === mode ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                  onClick={() => setViewport(mode)}
                >
                  <Icon className="size-3.5" />
                </button>
              );
            })}
            <span className="px-1 font-mono text-[11px] text-muted-foreground">{previewWidth}px</span>
          </div>
        ) : null}
      </div>
      <div className={cn("min-w-0", fullscreen && "min-h-0 flex-1")}>
        {tab === "preview" && previewDocument ? (
          <div className={cn("overflow-x-auto bg-[#f7f8fa] p-3", fullscreen && "h-full")}>
            <iframe
              title={title ? `${title} preview` : "Example preview"}
              sandbox=""
              srcDoc={previewDocument}
              style={{ width: responsive ? previewWidth : "100%", maxWidth: "100%" }}
              className={cn("mx-auto block border-0 bg-white", fullscreen ? "h-full min-h-[24rem]" : "h-64")}
            />
          </div>
        ) : null}
        {tab === "html" && html ? (
          <CodeBlockView code={html} html={highlightedHtml} language="html" numbered={false} className="my-0 rounded-none border-0" />
        ) : null}
        {tab === "css" && css ? (
          <CodeBlockView code={css} html={highlightedCss} language="css" numbered={false} className="my-0 rounded-none border-0" />
        ) : null}
        {tab === "combined" && combined ? (
          <CodeBlockView
            code={combined}
            html={highlightedCombined}
            language="html"
            numbered={false}
            className="my-0 rounded-none border-0"
          />
        ) : null}
      </div>
      {caption ? <p className="border-t border-border px-4 py-2 text-[13px] text-muted-foreground">{caption}</p> : null}
    </section>
  );
}
