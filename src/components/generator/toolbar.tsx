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

export function GeneratorToolbar() {
  const pathname = usePathname();
  const converterSlug = pathname.startsWith("/convert/") ? pathname.slice("/convert/".length) : "";
  const importLabel = converterSlug
    ? (converterSlug === "csv-to-html-table"
        ? "Upload CSV"
        : converterSlug === "excel-to-html-table"
          ? "Paste Excel data"
          : converterSlug === "google-sheets-to-html-table"
            ? "Paste spreadsheet data"
            : converterSlug === "json-to-html-table"
              ? "Import JSON"
              : converterSlug === "markdown-to-html-table"
                ? "Import Markdown"
                : "Import")
    : "Import";
  const saveStatus = useGeneratorStore((state) => state.saveStatus);
  const lastSavedAt = useGeneratorStore((state) => state.lastSavedAt);
  const persistEnabled = useGeneratorStore((state) => state.persistEnabled);
  const setPersistEnabled = useGeneratorStore((state) => state.setPersistEnabled);
  const setImportOpen = useGeneratorStore((state) => state.setImportOpen);
  const undo = useGeneratorStore((state) => state.undo);
  const redo = useGeneratorStore((state) => state.redo);
  const history = useGeneratorStore((state) => state.history);
  const newTable = useGeneratorStore((state) => state.newTable);
  const resetAll = useGeneratorStore((state) => state.resetAll);
  const clearData = useGeneratorStore((state) => state.clearData);
  const resetTableStyles = useGeneratorStore((state) => state.resetTableStyles);
  const addTableRow = useGeneratorStore((state) => state.addTableRow);
  const addTableColumn = useGeneratorStore((state) => state.addTableColumn);
  const insertSelectedRow = useGeneratorStore((state) => state.insertSelectedRow);
  const insertSelectedColumn = useGeneratorStore((state) => state.insertSelectedColumn);
  const duplicateSelectedRow = useGeneratorStore((state) => state.duplicateSelectedRow);
  const duplicateSelectedColumn = useGeneratorStore((state) => state.duplicateSelectedColumn);
  const removeSelectedRow = useGeneratorStore((state) => state.removeSelectedRow);
  const removeSelectedColumn = useGeneratorStore((state) => state.removeSelectedColumn);
  const clearSelectedCell = useGeneratorStore((state) => state.clearSelectedCell);
  const toggleCellMark = useGeneratorStore((state) => state.toggleCellMark);
  const updateCell = useGeneratorStore((state) => state.updateCell);
  const selection = useGeneratorStore((state) => state.selection);
  const table = useGeneratorStore((state) => state.table);
  const setCodeCollapsed = useGeneratorStore((state) => state.setCodeCollapsed);
  const codeCollapsed = useGeneratorStore((state) => state.codeCollapsed);
  const setSettingsCollapsed = useGeneratorStore((state) => state.setSettingsCollapsed);
  const settingsCollapsed = useGeneratorStore((state) => state.settingsCollapsed);
  const focusMode = useGeneratorStore((state) => state.focusMode);
  const setFocusMode = useGeneratorStore((state) => state.setFocusMode);
  const copiedFormat = useGeneratorStore((state) => state.copiedFormat);
  const setCopiedFormat = useGeneratorStore((state) => state.setCopiedFormat);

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
  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  return (
    <div
      className="flex flex-wrap items-center gap-1 rounded-lg border border-border bg-white px-2 py-1.5 shadow-[var(--shadow-panel)]"
      data-testid="generator-toolbar"
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
        <Group>
          <Button size="sm" variant="outline" onClick={newTable} data-testid="new-table">
            New table
          </Button>
          <Button size="sm" variant="outline" onClick={() => setImportOpen(true)} data-testid="import-data">
            <Upload />
            {importLabel}
          </Button>
        </Group>
        <Divider />
        <Group>
          <IconButton label="Undo" shortcut="⌘Z" onClick={undo} testId="undo" disabled={!canUndo}>
            <Undo2 />
          </IconButton>
          <IconButton label="Redo" shortcut="⇧⌘Z" onClick={redo} testId="redo" disabled={!canRedo}>
            <Redo2 />
          </IconButton>
        </Group>
        <Divider />
        <Group>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="sm"
                variant="outline"
                aria-label="Add row"
                onClick={addTableRow}
                className="text-foreground"
              >
                <BetweenHorizontalStart />
                <span className="hidden lg:inline">+ Row</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Add row</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="sm"
                variant="outline"
                aria-label="Add column"
                onClick={addTableColumn}
                className="text-foreground"
              >
                <BetweenVerticalStart />
                <span className="hidden lg:inline">+ Column</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Add column</TooltipContent>
          </Tooltip>
        </Group>
        <Divider />
        <Group className="hidden md:flex">
          <IconButton label="Bold" shortcut="⌘B" onClick={() => toggleCellMark("bold")}>
            <Bold />
          </IconButton>
          <IconButton label="Italic" onClick={() => toggleCellMark("italic")}>
            <Italic />
          </IconButton>
          <IconButton label="Underline" onClick={() => toggleCellMark("underline")}>
            <Underline />
          </IconButton>
          <IconButton label="Strikethrough" onClick={() => toggleCellMark("strike")}>
            <Strikethrough />
          </IconButton>
          <IconButton
            label="Link"
            onClick={() => {
              if (!selection) return;
              const href = window.prompt("Link URL", "https://");
              if (href == null) return;
              updateCell(selection.rowIndex, selection.columnIndex, { href });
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
              <DropdownMenuItem className="md:hidden" onClick={() => toggleCellMark("bold")}>
                Bold
              </DropdownMenuItem>
              <DropdownMenuItem className="md:hidden" onClick={() => toggleCellMark("italic")}>
                Italic
              </DropdownMenuItem>
              <DropdownMenuItem className="md:hidden" onClick={() => toggleCellMark("underline")}>
                Underline
              </DropdownMenuItem>
              <DropdownMenuItem className="md:hidden" onClick={() => toggleCellMark("strike")}>
                Strikethrough
              </DropdownMenuItem>
              <DropdownMenuSeparator className="md:hidden" />
              <DropdownMenuItem onClick={() => insertSelectedRow("before")}>Insert row before</DropdownMenuItem>
              <DropdownMenuItem onClick={() => insertSelectedRow("after")}>Insert row after</DropdownMenuItem>
              <DropdownMenuItem onClick={() => insertSelectedColumn("before")}>Insert column before</DropdownMenuItem>
              <DropdownMenuItem onClick={() => insertSelectedColumn("after")}>Insert column after</DropdownMenuItem>
              <DropdownMenuItem onClick={duplicateSelectedRow}>Duplicate row</DropdownMenuItem>
              <DropdownMenuItem onClick={duplicateSelectedColumn}>Duplicate column</DropdownMenuItem>
              <DropdownMenuItem onClick={removeSelectedRow}>Delete row</DropdownMenuItem>
              <DropdownMenuItem onClick={removeSelectedColumn}>Delete column</DropdownMenuItem>
              <DropdownMenuItem onClick={clearSelectedCell}>Clear cell</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={clearData} data-testid="clear-data">
                Clear table data
              </DropdownMenuItem>
              <DropdownMenuItem onClick={resetTableStyles} data-testid="reset-styles">
                Reset styles
              </DropdownMenuItem>
              <DropdownMenuItem onClick={resetAll} data-testid="reset-table">
                Reset table
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                data-testid="download-csv"
                onClick={() => downloadFile("table.csv", exportCsv(table), "text/csv")}
              >
                <Download />
                Download CSV
              </DropdownMenuItem>
              <DropdownMenuItem className="hidden lg:flex" onClick={() => setSettingsCollapsed(!settingsCollapsed)}>
                {settingsCollapsed ? "Show table settings" : "Hide table settings"}
              </DropdownMenuItem>
              <DropdownMenuItem className="hidden lg:flex" onClick={() => setCodeCollapsed(!codeCollapsed)}>
                {codeCollapsed ? "Show code panel" : "Hide code panel"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setPersistEnabled(!persistEnabled)}>
                {persistEnabled ? "Disable local saving" : "Enable local saving"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Group>
        <Divider />
        <Group>
          <IconButton
            label={focusMode ? "Exit focus mode" : "Enter focus mode"}
            shortcut="Esc"
            onClick={() => setFocusMode(!focusMode)}
            testId="focus-mode"
            pressed={focusMode}
          >
            {focusMode ? <Minimize2 /> : <Maximize2 />}
          </IconButton>
        </Group>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 text-[12px] text-muted-foreground",
                saveStatus === "saved" && "text-[#3f6b4a]",
              )}
              data-testid="save-status"
            >
              {saveStatus === "saved" ? <Check className="size-3.5" /> : null}
              {statusLabel}
            </span>
          </TooltipTrigger>
          <TooltipContent>{savedDetail}</TooltipContent>
        </Tooltip>
        <Button
          size="sm"
          data-testid="copy-code-toolbar"
          onClick={async () => {
            await navigator.clipboard.writeText(generateOutput(table).combined);
            setCopiedFormat("HTML and CSS");
            window.setTimeout(() => setCopiedFormat(null), 1500);
          }}
        >
          {copiedFormat === "HTML and CSS" ? <Check /> : <Copy />}
          {copiedFormat === "HTML and CSS" ? "Copied HTML and CSS" : "Copy code"}
        </Button>
      </div>
    </div>
  );
}
