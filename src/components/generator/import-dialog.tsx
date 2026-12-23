"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { converters, getConverter } from "@/lib/content/reference";
import { DEFAULT_IMPORT_LIMITS, parseImportedText } from "@/lib/table-engine";
import { useGeneratorStore } from "@/stores/generator-store";

export function ImportDialog() {
  const open = useGeneratorStore((state) => state.importOpen);
  const setOpen = useGeneratorStore((state) => state.setImportOpen);
  const importGrid = useGeneratorStore((state) => state.importGrid);
  const table = useGeneratorStore((state) => state.table);
  const pathname = usePathname();
  const converterSlug = pathname.startsWith("/convert/") ? pathname.slice("/convert/".length) : "";
  const converter = getConverter(converterSlug);
  const [text, setText] = useState("");
  const [filename, setFilename] = useState<string | null>(null);
  const [firstRowIsHeader, setFirstRowIsHeader] = useState(true);
  const [useFilenameCaption, setUseFilenameCaption] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmReplace, setConfirmReplace] = useState(false);
  const needsReplaceConfirm = table.sourceKind !== "sample" && table.sourceKind !== "blank";

  const preview = useMemo(() => {
    if (!text.trim()) return null;
    const parsed = parseImportedText(text);
    return parsed.ok ? parsed.rows : null;
  }, [text]);

  function reset() {
    setText("");
    setFilename(null);
    setError(null);
    setConfirmReplace(false);
  }

  async function onFile(file: File) {
    const allowed = /(\.csv|\.json|\.md|\.txt)$/i.test(file.name);
    if (!allowed) {
      setError("Unsupported file format. Use CSV, JSON, Markdown, or a text file.");
      return;
    }
    if (file.size > DEFAULT_IMPORT_LIMITS.maxFileBytes) {
      setError(`Files must be ${Math.round(DEFAULT_IMPORT_LIMITS.maxFileBytes / 1_000_000)} MB or smaller.`);
      return;
    }
    const contents = await file.text();
    setFilename(file.name.replace(/\.(csv|json|md|txt)$/i, ""));
    setText(contents);
    setError(null);
  }

  function applyImport() {
    if (!preview) {
      const parsed = parseImportedText(text);
      setError(parsed.ok ? "Paste table data or upload a CSV, JSON, or Markdown file." : parsed.error);
      return;
    }
    if (needsReplaceConfirm && !confirmReplace) {
      setConfirmReplace(true);
      return;
    }
    importGrid(preview, firstRowIsHeader, useFilenameCaption && filename ? filename : undefined);
    setOpen(false);
    reset();
  }

  const importLabel = converter?.importLabel ?? "Import data";
  const confirmLabel = preview
    ? `Import ${preview.length} rows × ${preview[0]?.length ?? 0} columns`
    : "Import table";

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) reset();
      }}
    >
      <DialogContent
        className="max-h-[min(90dvh,40rem)] max-w-2xl overflow-y-auto max-sm:top-auto max-sm:bottom-0 max-sm:left-0 max-sm:right-0 max-sm:max-h-[90dvh] max-sm:w-full max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-b-none max-sm:rounded-t-xl max-sm:p-4 max-sm:pb-[max(1rem,env(safe-area-inset-bottom))]"
        data-testid="import-dialog"
      >
        <DialogHeader>
          <DialogTitle>{importLabel}</DialogTitle>
          <DialogDescription>
            CSV, spreadsheet, Markdown, and JSON data are parsed in your browser. Nothing is uploaded
            to a server. Limit: {Math.round(DEFAULT_IMPORT_LIMITS.maxFileBytes / 1_000_000)} MB,{" "}
            {DEFAULT_IMPORT_LIMITS.maxRows} rows, {DEFAULT_IMPORT_LIMITS.maxColumns} columns.
          </DialogDescription>
        </DialogHeader>
        <div
          className="rounded-lg border border-dashed border-border bg-muted/40 p-4 text-sm"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            const file = event.dataTransfer.files[0];
            if (file) void onFile(file);
          }}
        >
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand-dark">
              <Upload className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <Label htmlFor="csv-file">Upload a file</Label>
              <input
                id="csv-file"
                data-testid="csv-file"
                type="file"
                accept=".csv,.json,.md,.txt,text/csv,application/json,text/markdown,text/plain"
                className="mt-2 block w-full min-w-0 text-sm"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void onFile(file);
                }}
              />
              <p className="mt-2 text-muted-foreground">
                CSV, JSON, Markdown, or text. Native Excel .xlsx files are not imported — save as CSV or paste cells instead.
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="paste-data">Paste {converter?.importFormat ?? "table"} data</Label>
          <Textarea
            id="paste-data"
            data-testid="paste-data"
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={8}
            className="min-h-32 text-base md:text-sm"
            placeholder={converter?.placeholder ?? converters[0]?.placeholder}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <Checkbox
              checked={firstRowIsHeader}
              onCheckedChange={(value) => setFirstRowIsHeader(value === true)}
            />
            First row contains headers
          </label>
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <Checkbox
              checked={useFilenameCaption}
              onCheckedChange={(value) => setUseFilenameCaption(value === true)}
            />
            Use filename as caption when available
          </label>
        </div>
        {preview ? (
          <div className="max-h-40 overflow-auto rounded-md border border-border">
            <table className="w-max min-w-full text-left text-xs">
              <tbody>
                {preview.slice(0, 6).map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b border-border">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="whitespace-nowrap px-2 py-1">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        {confirmReplace ? (
          <p className="text-sm text-foreground">This will replace the current table. Continue?</p>
        ) : null}
        <DialogFooter className="sticky bottom-0">
          <Button variant="outline" className="min-h-11 sm:min-h-8" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button className="min-h-11 sm:min-h-8" onClick={applyImport} data-testid="confirm-import">
            {confirmReplace ? "Replace table" : preview ? confirmLabel : "Import table"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
