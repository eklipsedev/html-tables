"use client";

import { useMemo, useState } from "react";
import { Check, ChevronDown, Copy, Download, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { generateOutput } from "@/lib/table-engine";
import { escapeCode, highlightLite } from "@/lib/syntax-lite";
import { useGeneratorStore } from "@/stores/generator-store";
import { cn } from "cn";

function downloadFile(filename: string, contents: string, type: string) {
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

const PRIMARY_TABS = [
  { value: "combined", label: "Combined", language: "html" },
  { value: "html", label: "HTML", language: "html" },
  { value: "css", label: "CSS", language: "css" },
] as const;

const MORE_TABS = [
  { value: "jsx", label: "JSX", language: "jsx" },
  { value: "markdown", label: "Markdown", language: "markdown" },
  { value: "json", label: "JSON", language: "json" },
  { value: "csv", label: "CSV", language: "plaintext" },
] as const;

function CodeView({ code, language, testId }: { code: string; language: string; testId?: string }) {
  const highlighted = useMemo(() => highlightLite(code, language), [code, language]);
  const html = highlighted ?? escapeCode(code);
  const lines = html.split("\n");

  return (
    <div className="flex min-h-0 min-w-0 flex-1 overflow-auto font-mono text-[13px] leading-6">
      <ol className="sticky left-0 select-none border-r border-white/10 bg-code px-2.5 py-4 text-right text-[11px] leading-6 text-zinc-500">
        {lines.map((_, index) => (
          <li key={index}>{index + 1}</li>
        ))}
      </ol>
      <pre className="min-w-0 flex-1 overflow-x-auto p-4 text-zinc-100">
        <code data-testid={testId} dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}

export function CodePanel() {
  const table = useGeneratorStore((state) => state.table);
  const patchExport = useGeneratorStore((state) => state.patchExport);
  const output = useMemo(() => generateOutput(table), [table]);
  const [tab, setTab] = useState("combined");
  const copiedFormat = useGeneratorStore((state) => state.copiedFormat);
  const setCopiedFormat = useGeneratorStore((state) => state.setCopiedFormat);
  const fullscreen = useGeneratorStore((state) => state.codeFullscreen);
  const setFullscreen = useGeneratorStore((state) => state.setCodeFullscreen);
  const copied = copiedFormat !== null;

  const current =
    tab === "html"
      ? output.html
      : tab === "css"
        ? output.css
        : tab === "jsx"
          ? output.jsx
          : tab === "markdown"
            ? output.markdown
            : tab === "json"
              ? output.json
              : tab === "csv"
                ? output.csv
                : output.combined;

  const language =
    [...PRIMARY_TABS, ...MORE_TABS].find((item) => item.value === tab)?.language ?? "html";

  const copyLabel =
    tab === "combined" ? "Copy HTML and CSS" : tab === "html" ? "Copy HTML" : tab === "css" ? "Copy CSS" : `Copy ${tab}`;

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(current);
    } catch {
      const area = document.createElement("textarea");
      area.value = current;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopiedFormat(copyLabel.replace(/^Copy /, ""));
    window.setTimeout(() => setCopiedFormat(null), 1500);
  }

  const moreActive = MORE_TABS.some((item) => item.value === tab);

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-lg border border-zinc-800 bg-code text-zinc-100 shadow-[var(--shadow-panel)]" data-testid="code-panel">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
        <h2 className="text-[13px] font-semibold">Code</h2>
        <div className="flex items-center gap-1">
          <Button
            size="icon-sm"
            variant="ghost"
            className="text-zinc-300 hover:bg-white/10 hover:text-white"
            aria-label="Open fullscreen code viewer"
            data-testid="code-fullscreen"
            onClick={() => setFullscreen(true)}
          >
            <Maximize2 />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-zinc-300 hover:bg-white/10 hover:text-white"
            onClick={copyCode}
            data-testid="copy-code"
          >
            {copied ? <Check /> : <Copy />}
            {copied ? `Copied ${copiedFormat}` : copyLabel}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-zinc-300 hover:bg-white/10 hover:text-white"
            data-testid="download-html"
            onClick={() =>
              downloadFile(
                "table.html",
                `<!doctype html><html><head><meta charset="utf-8"><title>${table.caption || "Table"}</title></head><body>${output.combined}</body></html>`,
                "text/html",
              )
            }
          >
            <Download />
            Download HTML
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-b border-white/10 px-3 py-2 text-[12px] text-zinc-400">
        <label className="flex items-center gap-2">
          <Checkbox
            checked={table.export.includeCss}
            onCheckedChange={(value) => patchExport({ includeCss: value === true })}
            className="border-zinc-500 data-checked:border-brand-action data-checked:bg-brand-action"
          />
          Include CSS
        </label>
        <label className="flex items-center gap-2">
          <Checkbox
            checked={table.export.minify}
            onCheckedChange={(value) => patchExport({ minify: value === true })}
            className="border-zinc-500 data-checked:border-brand-action data-checked:bg-brand-action"
            data-testid="minify-toggle"
          />
          Minify
        </label>
        <span className="ml-auto font-mono" data-testid="char-count">
          {current.length.toLocaleString()} characters
        </span>
      </div>
      <Tabs value={tab} onValueChange={setTab} className="flex min-h-0 flex-1 flex-col gap-0">
        <div className="flex items-center gap-1 border-b border-white/10 px-2">
          <TabsList variant="line" className="h-9 bg-transparent">
            {PRIMARY_TABS.map((item) => (
              <TabsTrigger
                key={item.value}
                value={item.value}
                className="text-[12px] text-zinc-400 data-active:border-brand data-active:text-white"
              >
                {item.label}
              </TabsTrigger>
            ))}
            {MORE_TABS.map((item) => (
              <TabsTrigger
                key={item.value}
                value={item.value}
                className="hidden text-[12px] text-zinc-400 data-active:border-brand data-active:text-white lg:inline-flex"
              >
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="sm"
                variant="ghost"
                className={cn("lg:hidden", moreActive ? "text-white" : "text-zinc-400 hover:text-white")}
              >
                More formats
                <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {MORE_TABS.map((item) => (
                <DropdownMenuItem key={item.value} onClick={() => setTab(item.value)}>
                  {item.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <CodeView code={current} language={language} testId="code-output" />
      </Tabs>
      <Dialog open={fullscreen} onOpenChange={setFullscreen}>
        <DialogContent className="flex h-[min(90vh,800px)] max-w-5xl flex-col overflow-hidden border-zinc-800 bg-code p-0 text-zinc-100">
          <DialogHeader className="border-b border-white/10 px-4 py-3">
            <DialogTitle className="text-white">Code</DialogTitle>
            <DialogDescription className="text-zinc-400">{copyLabel}</DialogDescription>
          </DialogHeader>
          <div className="min-h-0 flex-1">
            <CodeView code={current} language={language} />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

export { downloadFile };
