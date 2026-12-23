"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import { DEFAULT_IMPORT_LIMITS, generateCss, hasMeaningfulTableContent, parseClipboardText } from "@/lib/table-engine";
import { useGeneratorStore } from "@/stores/generator-store";
import { Bold, ClipboardPaste, Italic, Link2, Plus, Strikethrough, Underline } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GeneratorPanelHeader } from "./panel-header";
import { cn } from "cn";

function getPasteShortcut() {
  const platform = window.navigator.platform.toLowerCase();
  const agent = window.navigator.userAgent.toLowerCase();
  return platform.includes("mac") || agent.includes("mac") ? "⌘V" : "Ctrl+V";
}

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
  const setImportOpen = useGeneratorStore((state) => state.setImportOpen);
  const pasteAtSelection = useGeneratorStore((state) => state.pasteAtSelection);
  const toggleCellMark = useGeneratorStore((state) => state.toggleCellMark);
  const editorRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLTableElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const [addColumnOffset, setAddColumnOffset] = useState(0);
  const pasteShortcut = useSyncExternalStore(
    () => () => {},
    getPasteShortcut,
    () => "Ctrl+V",
  );
  const css = useMemo(() => generateCss({ ...table, export: { ...table.export, minify: false } }), [table]);
  const fillWidth = table.styles.width.unit === "%";
  const canAddRow = table.rows.length < DEFAULT_IMPORT_LIMITS.maxRows;
  const canAddColumn = table.columns.length < DEFAULT_IMPORT_LIMITS.maxColumns;
  const showEmptyHint = !previewMode && !hasMeaningfulTableContent(table);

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

  useLayoutEffect(() => {
    function updateOffset() {
      const tableEl = tableRef.current;
      const firstRow = tableEl?.querySelector("tr");
      if (!tableEl || !firstRow) {
        setAddColumnOffset(0);
        return;
      }
      setAddColumnOffset(firstRow.getBoundingClientRect().top - tableEl.getBoundingClientRect().top);
    }
    updateOffset();
    const tableEl = tableRef.current;
    if (!tableEl || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(updateOffset);
    observer.observe(tableEl);
    return () => observer.disconnect();
  }, [table.caption, table.styles.captionSide, table.rows.length, table.columns.length, previewMode]);

  useEffect(() => {
    if (previewMode || !selection) return;
    const cell = tableRef.current?.querySelector(`[data-testid="cell-${selection.rowIndex}-${selection.columnIndex}"]`);
    if (!(cell instanceof HTMLElement)) return;
    cell.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [selection, previewMode, table.columns.length, table.rows.length]);

  useEffect(() => {
    if (!editing || previewMode) return;
    const viewport = window.visualViewport;
    if (!viewport) return;
    function keepVisible() {
      editorRef.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    viewport.addEventListener("resize", keepVisible);
    viewport.addEventListener("scroll", keepVisible);
    return () => {
      viewport.removeEventListener("resize", keepVisible);
      viewport.removeEventListener("scroll", keepVisible);
    };
  }, [editing, previewMode]);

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

  const tableNode = (
    <table
      ref={tableRef}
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
  );

  return (
    <div className="generator-editor-panel flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-border bg-white shadow-[var(--shadow-panel)] max-lg:h-auto lg:h-full">
      <GeneratorPanelHeader title="Table editor" hideOnMobile>
        <div className="flex rounded-md border border-border p-0.5" role="group" aria-label="Editor mode">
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
      </GeneratorPanelHeader>
      {!previewMode && editing && selection ? (
        <div
          className="flex items-center gap-0.5 border-b border-border px-2 py-1 lg:hidden"
          role="toolbar"
          aria-label="Cell formatting"
        >
          <Button type="button" size="icon-sm" variant="ghost" className="size-11" aria-label="Bold" onMouseDown={(event) => event.preventDefault()} onClick={() => toggleCellMark("bold")}>
            <Bold />
          </Button>
          <Button type="button" size="icon-sm" variant="ghost" className="size-11" aria-label="Italic" onMouseDown={(event) => event.preventDefault()} onClick={() => toggleCellMark("italic")}>
            <Italic />
          </Button>
          <Button type="button" size="icon-sm" variant="ghost" className="size-11" aria-label="Underline" onMouseDown={(event) => event.preventDefault()} onClick={() => toggleCellMark("underline")}>
            <Underline />
          </Button>
          <Button type="button" size="icon-sm" variant="ghost" className="size-11" aria-label="Strikethrough" onMouseDown={(event) => event.preventDefault()} onClick={() => toggleCellMark("strike")}>
            <Strikethrough />
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            className="size-11"
            aria-label="Link"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              if (!selection) return;
              const href = window.prompt("Link URL", "https://");
              if (href == null) return;
              updateCell(selection.rowIndex, selection.columnIndex, { href });
            }}
          >
            <Link2 />
          </Button>
        </div>
      ) : null}
      <div
        className={cn(
          "generator-preview editor-canvas-grid min-h-0 flex-1 overflow-auto max-lg:flex-none max-lg:overflow-x-hidden max-lg:overflow-y-visible",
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
        <div className={cn("table-editor-surface", fillWidth ? "w-full" : "w-max min-w-full")}>
          <div
            className={cn(
              "grid items-start gap-x-3 gap-y-2.5",
              previewMode
                ? "grid-cols-1"
                : fillWidth
                  ? "grid-cols-[minmax(0,1fr)_auto] max-lg:grid-cols-1"
                  : "grid-cols-[max-content_auto] max-lg:grid-cols-1",
            )}
          >
            <div className="relative min-w-0">
              <div ref={scrollRef} className="table-editor-scroll">
                <div
                  className={cn("min-w-0", table.export.includeResponsiveWrapper ? table.className : undefined)}
                  style={{ overflow: "visible" }}
                >
                  {tableNode}
                </div>
              </div>
              <TableOverflowHint scrollRef={scrollRef} disabled={previewMode} />
            </div>
            {!previewMode ? (
              <button
                type="button"
                className="table-editor-insert size-9 min-h-9 min-w-9 self-start max-lg:!hidden"
                style={{ marginTop: addColumnOffset }}
                aria-label="Add column"
                title="Add column"
                disabled={!canAddColumn}
                onClick={addTableColumn}
              >
                <Plus className="size-3.5" />
                <span className="sr-only">Add column</span>
              </button>
            ) : null}
            {!previewMode ? (
              <div className="col-start-1 grid grid-cols-2 gap-2 max-lg:mt-0 lg:grid-cols-1">
                <button
                  type="button"
                  className="table-editor-insert h-11 min-h-11 w-full text-[13px] font-medium lg:h-9 lg:min-h-9 lg:text-[12px]"
                  aria-label="Add row"
                  disabled={!canAddRow}
                  onClick={addTableRow}
                >
                  <Plus className="size-3.5" />
                  Add row
                </button>
                <button
                  type="button"
                  className="table-editor-insert h-11 min-h-11 w-full text-[13px] font-medium lg:!hidden"
                  aria-label="Add column"
                  disabled={!canAddColumn}
                  onClick={addTableColumn}
                >
                  <Plus className="size-3.5" />
                  Add column
                </button>
              </div>
            ) : null}
          {showEmptyHint ? (
            <p
              className="col-start-1 mt-0.5 flex items-center gap-1.5 text-[12px] leading-4 text-muted-foreground"
              data-testid="empty-table-hint"
            >
              <ClipboardPaste className="size-3.5 shrink-0" aria-hidden="true" />
              <span>
                Paste spreadsheet data with {pasteShortcut} or{" "}
                <button
                  type="button"
                  className="underline decoration-border underline-offset-2 hover:text-foreground"
                  onClick={() => setImportOpen(true)}
                >
                  import a CSV file
                </button>
                .
              </span>
            </p>
          ) : null}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-border px-3 py-2 text-[12px] text-muted-foreground lg:px-4">
        <span>
          {dataRows} data rows · {table.columns.length} columns
          {table.hasFooter ? " · footer" : ""}
        </span>
        <span className="hidden lg:inline">{previewMode ? "Preview" : "Editing"}</span>
      </div>
    </div>
  );
}

function TableOverflowHint({
  scrollRef,
  disabled,
}: {
  scrollRef: RefObject<HTMLDivElement | null>;
  disabled: boolean;
}) {
  const [overflow, setOverflow] = useState(false);
  const [more, setMore] = useState(false);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || disabled) {
      setOverflow(false);
      setMore(false);
      return;
    }
    function update() {
      const node = scrollRef.current;
      if (!node) return;
      const hasOverflow = node.scrollWidth > node.clientWidth + 2;
      setOverflow(hasOverflow);
      setMore(hasOverflow && node.scrollLeft + node.clientWidth < node.scrollWidth - 6);
      if (node.scrollLeft > 8) setHint(false);
    }
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    observer?.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer?.disconnect();
    };
  }, [disabled, scrollRef]);

  if (disabled || !overflow) return null;

  return (
    <>
      {more ? <div className="table-overflow-fade lg:hidden" aria-hidden="true" /> : null}
      {hint && more ? (
        <p className="pointer-events-none absolute right-2 bottom-2 rounded-md bg-zinc-900/80 px-2 py-1 text-[11px] text-white lg:hidden">
          Swipe for more columns
        </p>
      ) : null}
    </>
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
  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  return (
    <Tag
      data-testid={`cell-${rowIndex}-${columnIndex}`}
      tabIndex={preview ? undefined : selected ? 0 : -1}
      className={cn(
        "relative min-w-0 outline-none lg:min-w-24",
        preview ? "cursor-default" : "cursor-text",
        selected && "z-[1] shadow-[inset_0_0_0_2px_#ef4444]",
        !text && !isEditing && "text-zinc-400",
      )}
      onPointerDown={(event) => {
        pointerStart.current = { x: event.clientX, y: event.clientY };
      }}
      onClick={(event) => {
        if (preview) return;
        const start = pointerStart.current;
        if (start && (Math.abs(event.clientX - start.x) > 8 || Math.abs(event.clientY - start.y) > 8)) {
          return;
        }
        if (selected && !isEditing) {
          onEdit();
          return;
        }
        onSelect();
      }}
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
