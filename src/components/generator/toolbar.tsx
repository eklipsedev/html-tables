"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  BetweenHorizontalStart,
  BetweenVerticalStart,
  Bold,
  Check,
  Copy,
  Download,
  Italic,
  Link2,
  Maximize2,
  Minimize2,
  MoreHorizontal,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { exportCsv, generateOutput } from "@/lib/table-engine";
import { downloadFile } from "./code-panel";
import { useGeneratorStore } from "@/stores/generator-store";
import { cn } from "cn";

function IconButton({
  label,
  shortcut,
  onClick,
  children,
  testId,
  variant = "ghost",
  disabled,
  pressed,
}: {
  label: string;
  shortcut?: string;
  onClick: () => void;
  children: ReactNode;
  testId?: string;
  variant?: "ghost" | "outline";
  disabled?: boolean;
  pressed?: boolean;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          size="icon-sm"
          variant={variant}
          aria-label={shortcut ? `${label} (${shortcut})` : label}
          aria-pressed={pressed}
          disabled={disabled}
          onClick={onClick}
          data-testid={testId}
          className={cn("text-foreground", pressed && "bg-muted", disabled && "opacity-40")}
        >
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        {label}
        {shortcut ? <span className="ml-1.5 text-muted-foreground">{shortcut}</span> : null}
      </TooltipContent>
    </Tooltip>
  );
}

function Group({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex items-center gap-0.5", className)}>{children}</div>;
}

function Divider() {
  return <span className="mx-0.5 hidden h-5 w-px bg-border sm:block" aria-hidden="true" />;
}

function SaveStatus({ className, testId }: { className?: string; testId?: string }) {
  const saveStatus = useGeneratorStore((state) => state.saveStatus);
  const lastSavedAt = useGeneratorStore((state) => state.lastSavedAt);
  const statusLabel =
    saveStatus === "saving"
      ? "Saving…"
      : saveStatus === "saved"
        ? "Saved locally"
        : saveStatus === "disabled"
          ? "Local save off"
          : saveStatus === "unavailable"
            ? "Storage unavailable"
            : "Unsaved changes";
  const savedDetail = lastSavedAt ? `Last saved ${new Date(lastSavedAt).toLocaleTimeString()}` : "Stored in this browser";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          className={cn(
            "inline-flex min-h-4 items-center gap-1.5 text-[12px] text-muted-foreground",
            saveStatus === "saved" && "text-[#3f6b4a]",
            className,
          )}
          data-testid={testId}
        >
          {saveStatus === "saved" ? <Check className="size-3.5" /> : null}
          {statusLabel}
        </span>
      </TooltipTrigger>
      <TooltipContent>{savedDetail}</TooltipContent>
    </Tooltip>
  );
}

function useToolbarActions() {
  const pathname = usePathname();
  const converterSlug = pathname.startsWith("/convert/") ? pathname.slice("/convert/".length) : "";
  const importLabel = converterSlug
    ? converterSlug === "csv-to-html-table"
      ? "Upload CSV"
      : converterSlug === "excel-to-html-table"
        ? "Paste Excel data"
        : converterSlug === "google-sheets-to-html-table"
          ? "Paste spreadsheet data"
          : converterSlug === "json-to-html-table"
            ? "Import JSON"
            : converterSlug === "markdown-to-html-table"
              ? "Import Markdown"
              : "Import"
    : "Import";

  return {
    importLabel,
    setImportOpen: useGeneratorStore((state) => state.setImportOpen),
    undo: useGeneratorStore((state) => state.undo),
    redo: useGeneratorStore((state) => state.redo),
    history: useGeneratorStore((state) => state.history),
    newTable: useGeneratorStore((state) => state.newTable),
    resetAll: useGeneratorStore((state) => state.resetAll),
    clearData: useGeneratorStore((state) => state.clearData),
    resetTableStyles: useGeneratorStore((state) => state.resetTableStyles),
    addTableRow: useGeneratorStore((state) => state.addTableRow),
    addTableColumn: useGeneratorStore((state) => state.addTableColumn),
    insertSelectedRow: useGeneratorStore((state) => state.insertSelectedRow),
    insertSelectedColumn: useGeneratorStore((state) => state.insertSelectedColumn),
    duplicateSelectedRow: useGeneratorStore((state) => state.duplicateSelectedRow),
    duplicateSelectedColumn: useGeneratorStore((state) => state.duplicateSelectedColumn),
    removeSelectedRow: useGeneratorStore((state) => state.removeSelectedRow),
    removeSelectedColumn: useGeneratorStore((state) => state.removeSelectedColumn),
    clearSelectedCell: useGeneratorStore((state) => state.clearSelectedCell),
    toggleCellMark: useGeneratorStore((state) => state.toggleCellMark),
    updateCell: useGeneratorStore((state) => state.updateCell),
    selection: useGeneratorStore((state) => state.selection),
    table: useGeneratorStore((state) => state.table),
    setCodeCollapsed: useGeneratorStore((state) => state.setCodeCollapsed),
    codeCollapsed: useGeneratorStore((state) => state.codeCollapsed),
    setSettingsCollapsed: useGeneratorStore((state) => state.setSettingsCollapsed),
    settingsCollapsed: useGeneratorStore((state) => state.settingsCollapsed),
    persistEnabled: useGeneratorStore((state) => state.persistEnabled),
    setPersistEnabled: useGeneratorStore((state) => state.setPersistEnabled),
    focusMode: useGeneratorStore((state) => state.focusMode),
    setFocusMode: useGeneratorStore((state) => state.setFocusMode),
    copiedFormat: useGeneratorStore((state) => state.copiedFormat),
    setCopiedFormat: useGeneratorStore((state) => state.setCopiedFormat),
    mobileMode: useGeneratorStore((state) => state.mobileMode),
  };
}

function MoreItems({
  onAction,
}: {
  onAction?: () => void;
}) {
  const actions = useToolbarActions();
  const run = (fn: () => void) => {
    fn();
    onAction?.();
  };

  return (
    <>
      <DropdownMenuItem onClick={() => run(actions.newTable)}>New table</DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(actions.redo)} disabled={actions.history.future.length === 0}>
        Redo
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(actions.addTableRow)}>Add row</DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(actions.addTableColumn)}>Add column</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem onClick={() => run(() => actions.insertSelectedRow("before"))}>Insert row before</DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(() => actions.insertSelectedRow("after"))}>Insert row after</DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(() => actions.insertSelectedColumn("before"))}>Insert column before</DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(() => actions.insertSelectedColumn("after"))}>Insert column after</DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(actions.duplicateSelectedRow)}>Duplicate row</DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(actions.duplicateSelectedColumn)}>Duplicate column</DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(actions.removeSelectedRow)}>Delete row</DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(actions.removeSelectedColumn)}>Delete column</DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(actions.clearSelectedCell)}>Clear cell</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem className="md:hidden" onClick={() => run(() => actions.toggleCellMark("bold"))}>
        Bold
      </DropdownMenuItem>
      <DropdownMenuItem className="md:hidden" onClick={() => run(() => actions.toggleCellMark("italic"))}>
        Italic
      </DropdownMenuItem>
      <DropdownMenuItem className="md:hidden" onClick={() => run(() => actions.toggleCellMark("underline"))}>
        Underline
      </DropdownMenuItem>
      <DropdownMenuItem className="md:hidden" onClick={() => run(() => actions.toggleCellMark("strike"))}>
        Strikethrough
      </DropdownMenuItem>
      <DropdownMenuSeparator className="md:hidden" />
      <DropdownMenuItem onClick={() => run(actions.clearData)} data-testid="clear-data">
        Clear table data
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(actions.resetTableStyles)} data-testid="reset-styles">
        Reset styles
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(actions.resetAll)} data-testid="reset-table">
        Reset table
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        data-testid="download-csv"
        onClick={() =>
          run(() => downloadFile("table.csv", exportCsv(actions.table), "text/csv"))
        }
      >
        <Download />
        Download CSV
      </DropdownMenuItem>
      <DropdownMenuItem
        className="lg:hidden"
        data-testid="focus-mode-mobile"
        onClick={() => run(() => actions.setFocusMode(!actions.focusMode))}
      >
        {actions.focusMode ? "Exit focus mode" : "Focus mode"}
      </DropdownMenuItem>
      <DropdownMenuItem className="hidden lg:flex" onClick={() => run(() => actions.setSettingsCollapsed(!actions.settingsCollapsed))}>
        {actions.settingsCollapsed ? "Show table settings" : "Hide table settings"}
      </DropdownMenuItem>
      <DropdownMenuItem className="hidden lg:flex" onClick={() => run(() => actions.setCodeCollapsed(!actions.codeCollapsed))}>
        {actions.codeCollapsed ? "Show code panel" : "Hide code panel"}
      </DropdownMenuItem>
      <DropdownMenuItem onClick={() => run(() => actions.setPersistEnabled(!actions.persistEnabled))}>
        {actions.persistEnabled ? "Disable local saving" : "Enable local saving"}
      </DropdownMenuItem>
    </>
  );
}

function CopyCodeButton({ className, compact }: { className?: string; compact?: boolean }) {
  const copiedFormat = useGeneratorStore((state) => state.copiedFormat);
  const setCopiedFormat = useGeneratorStore((state) => state.setCopiedFormat);
  const table = useGeneratorStore((state) => state.table);
  const copied = copiedFormat === "HTML and CSS";

  return (
    <Button
      size="sm"
      data-testid={compact ? undefined : "copy-code-toolbar"}
      className={cn("min-h-11 px-3 lg:min-h-7", className)}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(generateOutput(table).combined);
        } catch {
          const area = document.createElement("textarea");
          area.value = generateOutput(table).combined;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.left = "-9999px";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          area.remove();
        }
        setCopiedFormat("HTML and CSS");
        window.setTimeout(() => setCopiedFormat(null), 1500);
      }}
    >
      {copied ? <Check /> : <Copy />}
      {copied ? (compact ? "Copied ✓" : "Copied HTML and CSS") : compact ? "Copy" : "Copy code"}
    </Button>
  );
}

export function GeneratorToolbar() {
  const actions = useToolbarActions();
  const canUndo = actions.history.past.length > 0;
  const canRedo = actions.history.future.length > 0;

  return (
    <>
      <div
        className={cn(
          "generator-toolbar-sticky sticky z-30 hidden flex-wrap items-center gap-1 rounded-lg border border-border bg-white px-2 py-1.5 shadow-[var(--shadow-panel)] lg:flex",
          actions.focusMode ? "top-2" : "top-[var(--header-height)]",
        )}
        data-testid="generator-toolbar"
      >
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
          <Group>
            <Button size="sm" variant="outline" onClick={actions.newTable} data-testid="new-table">
              New table
            </Button>
            <Button size="sm" variant="outline" onClick={() => actions.setImportOpen(true)} data-testid="import-data">
              <Upload />
              {actions.importLabel}
            </Button>
          </Group>
          <Divider />
          <Group>
            <IconButton label="Undo" shortcut="⌘Z" onClick={actions.undo} testId="undo" disabled={!canUndo}>
              <Undo2 />
            </IconButton>
            <IconButton label="Redo" shortcut="⇧⌘Z" onClick={actions.redo} testId="redo" disabled={!canRedo}>
              <Redo2 />
            </IconButton>
          </Group>
          <Divider />
          <Group>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button type="button" size="sm" variant="outline" aria-label="Add row" onClick={actions.addTableRow} className="text-foreground">
                  <BetweenHorizontalStart />
                  <span className="hidden lg:inline">+ Row</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Add row</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button type="button" size="sm" variant="outline" aria-label="Add column" onClick={actions.addTableColumn} className="text-foreground">
                  <BetweenVerticalStart />
                  <span className="hidden lg:inline">+ Column</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Add column</TooltipContent>
            </Tooltip>
          </Group>
          <Divider />
          <Group className="hidden md:flex">
            <IconButton label="Bold" shortcut="⌘B" onClick={() => actions.toggleCellMark("bold")}>
              <Bold />
            </IconButton>
            <IconButton label="Italic" onClick={() => actions.toggleCellMark("italic")}>
              <Italic />
            </IconButton>
            <IconButton label="Underline" onClick={() => actions.toggleCellMark("underline")}>
              <Underline />
            </IconButton>
            <IconButton label="Strikethrough" onClick={() => actions.toggleCellMark("strike")}>
              <Strikethrough />
            </IconButton>
            <IconButton
              label="Link"
              onClick={() => {
                if (!actions.selection) return;
                const href = window.prompt("Link URL", "https://");
                if (href == null) return;
                actions.updateCell(actions.selection.rowIndex, actions.selection.columnIndex, { href });
              }}
            >
              <Link2 />
            </IconButton>
          </Group>
          <Divider />
          <Group>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" variant="ghost" aria-label="More actions">
                  <MoreHorizontal />
                  More
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <MoreItems />
              </DropdownMenuContent>
            </DropdownMenu>
          </Group>
          <Divider />
          <Group>
            <IconButton
              label={actions.focusMode ? "Exit focus mode" : "Enter focus mode"}
              shortcut="Esc"
              onClick={() => actions.setFocusMode(!actions.focusMode)}
              testId="focus-mode"
              pressed={actions.focusMode}
            >
              {actions.focusMode ? <Minimize2 /> : <Maximize2 />}
            </IconButton>
          </Group>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <SaveStatus testId="save-status" />
          <CopyCodeButton />
        </div>
      </div>

      <div
        className={cn(
          "generator-toolbar-sticky sticky z-30 grid grid-cols-[auto_auto_auto_1fr] items-center gap-1 rounded-lg border border-border bg-white p-1 shadow-[var(--shadow-panel)] lg:hidden",
          actions.focusMode ? "top-2" : "top-[var(--header-height)]",
        )}
      >
        <Button
          size="sm"
          variant="outline"
          className="h-11 min-h-11 px-2.5"
          onClick={() => actions.setImportOpen(true)}
        >
          <Upload />
          <span className="max-[360px]:sr-only">{actions.importLabel}</span>
        </Button>
        <Button
          size="icon-sm"
          variant="outline"
          className="size-11"
          aria-label="Undo"
          disabled={!canUndo}
          onClick={actions.undo}
        >
          <Undo2 />
        </Button>
        <Sheet>
          <SheetTrigger asChild>
            <Button size="sm" variant="outline" className="h-11 min-h-11 px-2.5" aria-label="More actions">
              <MoreHorizontal />
              More
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="max-h-[85dvh] gap-0 rounded-t-xl p-0 pb-[env(safe-area-inset-bottom)]">
            <SheetHeader className="border-b border-border px-4 py-4">
              <SheetTitle className="pr-10 text-left">Table actions</SheetTitle>
            </SheetHeader>
            <div className="overflow-y-auto p-2">
              <MobileActionList />
            </div>
          </SheetContent>
        </Sheet>
        {actions.mobileMode === "code" ? (
          <span />
        ) : (
          <CopyCodeButton compact className="h-11 w-full justify-self-stretch" />
        )}
      </div>
    </>
  );
}

function MobileActionList() {
  const actions = useToolbarActions();
  const itemClass = "flex min-h-11 w-full items-center rounded-md px-3 text-sm hover:bg-muted";

  return (
    <div className="flex flex-col pb-2">
      <p className="px-3 pt-2 pb-1 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">Table</p>
      <button type="button" className={itemClass} onClick={actions.newTable}>
        New table
      </button>
      <button type="button" className={itemClass} onClick={actions.redo} disabled={actions.history.future.length === 0}>
        Redo
      </button>
      <button type="button" className={itemClass} onClick={actions.addTableRow}>
        Add row
      </button>
      <button type="button" className={itemClass} onClick={actions.addTableColumn}>
        Add column
      </button>
      <div className="my-2 h-px bg-border" />
      <p className="px-3 pb-1 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">Insert</p>
      <button type="button" className={itemClass} onClick={() => actions.insertSelectedRow("before")}>
        Insert row before
      </button>
      <button type="button" className={itemClass} onClick={() => actions.insertSelectedRow("after")}>
        Insert row after
      </button>
      <button type="button" className={itemClass} onClick={() => actions.insertSelectedColumn("before")}>
        Insert column before
      </button>
      <button type="button" className={itemClass} onClick={() => actions.insertSelectedColumn("after")}>
        Insert column after
      </button>
      <button type="button" className={itemClass} onClick={actions.duplicateSelectedRow}>
        Duplicate row
      </button>
      <button type="button" className={itemClass} onClick={actions.duplicateSelectedColumn}>
        Duplicate column
      </button>
      <button type="button" className={itemClass} onClick={actions.removeSelectedRow}>
        Delete row
      </button>
      <button type="button" className={itemClass} onClick={actions.removeSelectedColumn}>
        Delete column
      </button>
      <button type="button" className={itemClass} onClick={actions.clearSelectedCell}>
        Clear cell
      </button>
      <div className="my-2 h-px bg-border" />
      <p className="px-3 pb-1 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">Reset</p>
      <button type="button" className={itemClass} onClick={actions.clearData}>
        Clear table data
      </button>
      <button type="button" className={itemClass} onClick={actions.resetTableStyles}>
        Reset styles
      </button>
      <button type="button" className={itemClass} onClick={actions.resetAll}>
        Reset table
      </button>
      <div className="my-2 h-px bg-border" />
      <button
        type="button"
        className={itemClass}
        onClick={() => downloadFile("table.csv", exportCsv(actions.table), "text/csv")}
      >
        Download CSV
      </button>
      <button
        type="button"
        className={itemClass}
        onClick={() => actions.setFocusMode(!actions.focusMode)}
      >
        {actions.focusMode ? "Exit focus mode" : "Focus mode"}
      </button>
      <button type="button" className={itemClass} onClick={() => actions.setPersistEnabled(!actions.persistEnabled)}>
        {actions.persistEnabled ? "Disable local saving" : "Enable local saving"}
      </button>
    </div>
  );
}

export { SaveStatus };
