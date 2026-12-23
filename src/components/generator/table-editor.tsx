"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { generateCss } from "@/lib/table-engine";
import { parseClipboardText } from "@/lib/table-engine";
import { useGeneratorStore } from "@/stores/generator-store";
import { Plus } from "lucide-react";
import { cn } from "cn";

function CellView({
  text,
  marks,
  href,
}: {
  text: string;
  marks: string[];
  href: string | null;
}) {
  let content: ReactNode = text || "\u00a0";
  if (marks.includes("strike")) content = <s>{content}</s>;
  if (marks.includes("underline")) content = <u>{content}</u>;
  if (marks.includes("italic")) content = <em>{content}</em>;
  if (marks.includes("bold")) content = <strong>{content}</strong>;
  if (href) content = <a href={href}>{content}</a>;
  return <>{content}</>;
}

export function TableEditor() {
  const table = useGeneratorStore((state) => state.table);
  const selection = useGeneratorStore((state) => state.selection);
  const editing = useGeneratorStore((state) => state.editing);
  const setSelection = useGeneratorStore((state) => state.setSelection);
  const setEditing = useGeneratorStore((state) => state.setEditing);
  const updateCell = useGeneratorStore((state) => state.updateCell);
  const previewMode = useGeneratorStore((state) => state.previewMode);
  const addTableRow = useGeneratorStore((state) => state.addTableRow);
  const addTableColumn = useGeneratorStore((state) => state.addTableColumn);
  const setPreviewMode = useGeneratorStore((state) => state.setPreviewMode);
  const pasteAtSelection = useGeneratorStore((state) => state.pasteAtSelection);
  const editorRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const css = useMemo(() => generateCss({ ...table, export: { ...table.export, minify: false } }), [table]);

  useEffect(() => {
    if (!editing || previewMode || !editorRef.current || !selection) return;
    editorRef.current.focus();
    const range = document.createRange();
    range.selectNodeContents(editorRef.current);
    if (draft != null) range.collapse(false);
    const selectionRange = window.getSelection();
    selectionRange?.removeAllRanges();
    selectionRange?.addRange(range);
  }, [editing, selection, draft, previewMode]);

  function moveSelection(rowDelta: number, columnDelta: number) {
    if (!selection) return;
    const rowIndex = Math.min(table.rows.length - 1, Math.max(0, selection.rowIndex + rowDelta));
    const columnIndex = Math.min(table.columns.length - 1, Math.max(0, selection.columnIndex + columnDelta));
    setSelection({ rowIndex, columnIndex });
    setEditing(false);
    setDraft(null);
  }

  function startEditing(nextDraft?: string) {
    if (previewMode) return;
    setDraft(nextDraft ?? null);
    setEditing(true);
  }

  function commitEditor() {
    if (!selection || !editorRef.current) return;
    updateCell(selection.rowIndex, selection.columnIndex, {
      text: editorRef.current.textContent ?? "",
    });
    setEditing(false);
    setDraft(null);
  }

  const dataRows = table.rows.filter((row) => row.kind === "body").length;

  function renderCell(rowIndex: number, columnIndex: number, cell: (typeof table.rows)[number]["cells"][number], as: "th" | "td") {
    return (
      <EditorCell
        key={cell.id}
        as={as}
        rowIndex={rowIndex}
        columnIndex={columnIndex}
        selected={!previewMode && selection?.rowIndex === rowIndex && selection.columnIndex === columnIndex}
        editing={!previewMode && editing}
        preview={previewMode}
        editorRef={editorRef}
        text={cell.content.text}
        draft={draft}
        marks={cell.content.marks}
        href={cell.content.href}
        onSelect={() => {
          if (previewMode) return;
          setSelection({ rowIndex, columnIndex });
          setEditing(false);
          setDraft(null);
        }}
        onEdit={(nextDraft) => {
          if (previewMode) return;
          setSelection({ rowIndex, columnIndex });
          startEditing(nextDraft);
        }}
        onCommit={commitEditor}
        onMove={moveSelection}
      />
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-border bg-white shadow-[var(--shadow-panel)]">
      <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2">
        <h2 className="text-[13px] font-semibold">Table editor</h2>
        <div className="ml-auto flex rounded-md border border-border p-0.5" role="group" aria-label="Editor mode">
          <button
            type="button"
            className={cn(
              "rounded-[5px] px-2 py-1 text-[12px] font-medium text-muted-foreground",
              !previewMode && "bg-muted text-foreground",
            )}
            aria-pressed={!previewMode}
            onClick={() => setPreviewMode(false)}
          >
            Edit
          </button>
          <button
            type="button"
            className={cn(
              "rounded-[5px] px-2 py-1 text-[12px] font-medium text-muted-foreground",
              previewMode && "bg-muted text-foreground",
            )}
            aria-pressed={previewMode}
            onClick={() => setPreviewMode(true)}
          >
            Preview
          </button>
        </div>
      </div>
      <div
        className={cn(
          "generator-preview editor-canvas-grid min-h-0 flex-1 overflow-auto p-5",
          previewMode && "preview-mode",
        )}
        data-testid="table-canvas"
        onPaste={(event) => {
          if (previewMode) return;
          const text = event.clipboardData.getData("text/plain");
          const parsed = parseClipboardText(text);
          if (parsed.kind === "too-large") {
            event.preventDefault();
            window.alert(parsed.error);
            return;
          }
          if (parsed.kind === "grid") {
            event.preventDefault();
            pasteAtSelection(parsed.cells);
            setEditing(false);
            setDraft(null);
          }
        }}
      >
        <style>{css}</style>
        <div className={cn("relative bg-white", table.export.includeResponsiveWrapper ? table.className : undefined)}>
          <div className="flex items-start gap-2">
          <table
            className={!table.export.includeResponsiveWrapper ? table.className : undefined}
            role="grid"
            aria-label={table.caption || "Editable table"}
          >
            {table.caption ? <caption>{table.caption}</caption> : null}
            {table.rows.some((row) => row.kind === "header") ? (
              <thead>
                {table.rows
                  .filter((row) => row.kind === "header")
                  .map((row) => {
                    const rowIndex = table.rows.findIndex((item) => item.id === row.id);
                    return (
                      <tr key={row.id}>
                        {row.cells.map((cell, columnIndex) => renderCell(rowIndex, columnIndex, cell, "th"))}
                      </tr>
                    );
                  })}
              </thead>
            ) : null}
            <tbody>
              {table.rows
                .filter((row) => row.kind === "body")
                .map((row) => {
                  const rowIndex = table.rows.findIndex((item) => item.id === row.id);
                  return (
                    <tr key={row.id}>
                      {row.cells.map((cell, columnIndex) => {
                        const headerColumn = table.hasHeaderColumn && columnIndex === 0;
                        return renderCell(rowIndex, columnIndex, cell, headerColumn ? "th" : "td");
                      })}
                    </tr>
                  );
                })}
            </tbody>
            {table.rows.some((row) => row.kind === "footer") ? (
              <tfoot>
                {table.rows
                  .filter((row) => row.kind === "footer")
                  .map((row) => {
                    const rowIndex = table.rows.findIndex((item) => item.id === row.id);
                    return (
                      <tr key={row.id}>
                        {row.cells.map((cell, columnIndex) => renderCell(rowIndex, columnIndex, cell, "td"))}
                      </tr>
                    );
                  })}
              </tfoot>
            ) : null}
          </table>
          {!previewMode ? (
            <button
              type="button"
              className="mt-8 hidden h-auto min-h-8 shrink-0 rounded-md border border-dashed border-border px-1.5 text-muted-foreground hover:border-brand/50 hover:text-brand-dark lg:inline-flex lg:items-center"
              aria-label="Add column"
              onClick={addTableColumn}
            >
              <Plus className="size-3.5" />
            </button>
          ) : null}
          </div>
          {!previewMode ? (
            <button
              type="button"
              className="mt-2 inline-flex w-full items-center justify-center gap-1 rounded-md border border-dashed border-border py-1.5 text-[12px] text-muted-foreground hover:border-brand/50 hover:text-brand-dark"
              aria-label="Add row"
              onClick={addTableRow}
            >
              <Plus className="size-3.5" />
              Add row
            </button>
          ) : null}
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-border px-3 py-2 text-[12px] text-muted-foreground">
        <span>
          {dataRows} data rows · {table.columns.length} columns
          {table.hasFooter ? " · footer" : ""}
        </span>
        <span>{previewMode ? "Preview" : "Editing"}</span>
      </div>
    </div>
  );
}

function EditorCell({
  as,
  rowIndex,
  columnIndex,
  selected,
  editing,
  preview,
  editorRef,
  text,
  draft,
  marks,
  href,
  onSelect,
  onEdit,
  onCommit,
  onMove,
}: {
  as: "th" | "td";
  rowIndex: number;
  columnIndex: number;
  selected: boolean;
  editing: boolean;
  preview: boolean;
  editorRef: RefObject<HTMLDivElement | null>;
  text: string;
  draft: string | null;
  marks: string[];
  href: string | null;
  onSelect: () => void;
  onEdit: (nextDraft?: string) => void;
  onCommit: () => void;
  onMove: (rowDelta: number, columnDelta: number) => void;
}) {
  const Tag = as;
  const isEditing = selected && editing;
  const editorText = draft ?? text;

  return (
    <Tag
      data-testid={`cell-${rowIndex}-${columnIndex}`}
      tabIndex={preview ? undefined : selected ? 0 : -1}
      className={cn(
        "relative min-w-24 outline-none",
        preview ? "cursor-default" : "cursor-text",
        selected && "z-[1] shadow-[inset_0_0_0_2px_#ef4444]",
        !text && !isEditing && "text-zinc-400",
      )}
      onClick={onSelect}
      onDoubleClick={() => onEdit()}
      onKeyDown={(event) => {
        if (preview) return;
        if (isEditing) {
          if (event.key === "Escape") {
            event.preventDefault();
            onSelect();
          }
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            onCommit();
            onMove(1, 0);
          }
          if (event.key === "Tab") {
            event.preventDefault();
            onCommit();
            onMove(0, event.shiftKey ? -1 : 1);
          }
          return;
        }

        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "c") {
          event.preventDefault();
          void navigator.clipboard.writeText(text);
        } else if (event.key === "Enter" || event.key === "F2") {
          event.preventDefault();
          onEdit();
        } else if (event.key === "Tab") {
          event.preventDefault();
          onMove(0, event.shiftKey ? -1 : 1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          onMove(0, 1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          onMove(0, -1);
        } else if (event.key === "ArrowDown") {
          event.preventDefault();
          onMove(1, 0);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          onMove(-1, 0);
        } else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey) {
          event.preventDefault();
          onEdit(event.key);
        }
      }}
    >
      {selected && !preview ? (
        <>
          <span className="pointer-events-none absolute -top-[3px] -left-[3px] size-1.5 bg-brand" />
          <span className="pointer-events-none absolute -top-[3px] -right-[3px] size-1.5 bg-brand" />
          <span className="pointer-events-none absolute -bottom-[3px] -left-[3px] size-1.5 bg-brand" />
          <span className="pointer-events-none absolute -right-[3px] -bottom-[3px] size-1.5 bg-brand" />
        </>
      ) : null}
      {isEditing ? (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          className="min-h-5 outline-none"
          onBlur={onCommit}
        >
          {editorText}
        </div>
      ) : (
        <CellView text={text} marks={marks} href={href} />
      )}
    </Tag>
  );
}
