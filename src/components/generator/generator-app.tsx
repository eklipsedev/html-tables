"use client";

import { useEffect } from "react";
import { Shield } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getExampleTable } from "@/lib/content/examples";
import { APPLIED_EXAMPLE_SESSION_KEY, decideExampleLoad } from "@/lib/generator/example-intent";
import {
  backupTable,
  canUseStorage,
  clearSavedTable,
  loadPrefs,
  loadSavedTable,
  savePrefs,
  saveTable,
} from "@/lib/persistence";
import { createDefaultTable, createSampleTable, serializeTable } from "@/lib/table-engine";
import { useGeneratorStore } from "@/stores/generator-store";
import { CodePanel } from "./code-panel";
import { CollapsedPanelRail } from "./collapsed-panel-rail";
import { ImportDialog } from "./import-dialog";
import { GeneratorSidebar } from "./sidebar";
import { TableEditor } from "./table-editor";
import { GeneratorToolbar } from "./toolbar";

export function GeneratorApp() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const hydrate = useGeneratorStore((state) => state.hydrate);
  const hydrated = useGeneratorStore((state) => state.hydrated);
  const table = useGeneratorStore((state) => state.table);
  const persistEnabled = useGeneratorStore((state) => state.persistEnabled);
  const setSaveStatus = useGeneratorStore((state) => state.setSaveStatus);
  const mobileMode = useGeneratorStore((state) => state.mobileMode);
  const setMobileMode = useGeneratorStore((state) => state.setMobileMode);
  const settingsCollapsed = useGeneratorStore((state) => state.settingsCollapsed);
  const setSettingsCollapsed = useGeneratorStore((state) => state.setSettingsCollapsed);
  const codeCollapsed = useGeneratorStore((state) => state.codeCollapsed);
  const setCodeCollapsed = useGeneratorStore((state) => state.setCodeCollapsed);
  const pendingExample = useGeneratorStore((state) => state.pendingExample);
  const setPendingExample = useGeneratorStore((state) => state.setPendingExample);
  const loadTable = useGeneratorStore((state) => state.loadTable);
  const focusMode = useGeneratorStore((state) => state.focusMode);
  const setFocusMode = useGeneratorStore((state) => state.setFocusMode);
  const importOpen = useGeneratorStore((state) => state.importOpen);
  const setImportOpen = useGeneratorStore((state) => state.setImportOpen);
  const codeFullscreen = useGeneratorStore((state) => state.codeFullscreen);
  const setCodeFullscreen = useGeneratorStore((state) => state.setCodeFullscreen);

  useEffect(() => {
    const prefs = loadPrefs();
    const storageAvailable = canUseStorage();
    const saved = prefs.enabled && storageAvailable ? loadSavedTable() : null;
    hydrate(saved, prefs.enabled, storageAvailable);
  }, [hydrate]);

  useEffect(() => {
    if (!hydrated) return;
    const exampleId = searchParams.get("example");
    if (!exampleId) return;
    const example = getExampleTable(exampleId);
    if (!example) return;
    const applied = window.sessionStorage.getItem(APPLIED_EXAMPLE_SESSION_KEY);
    const current = serializeTable(useGeneratorStore.getState().table);
    const intent = decideExampleLoad({
      exampleId,
      exampleSerialized: serializeTable(example),
      currentSerialized: current,
      untouchedSerialized: [serializeTable(createDefaultTable()), serializeTable(createSampleTable())],
      appliedExampleId: applied,
    });
    if (intent === "skip") return;
    if (intent === "prompt") {
      setPendingExample(example);
      return;
    }
    window.sessionStorage.setItem(APPLIED_EXAMPLE_SESSION_KEY, exampleId);
    loadTable(example);
  }, [hydrated, loadTable, searchParams, setPendingExample]);

  useEffect(() => {
    savePrefs({ enabled: persistEnabled });
    if (!persistEnabled) {
      clearSavedTable();
    }
  }, [persistEnabled]);

  useEffect(() => {
    if (!hydrated || !persistEnabled) return;
    if (!canUseStorage()) {
      setSaveStatus("unavailable");
      return;
    }
    setSaveStatus("saving");
    const timer = window.setTimeout(() => {
      try {
        const savedAt = saveTable(table);
        setSaveStatus("saved", savedAt);
      } catch {
        setSaveStatus("unavailable");
      }
    }, 400);
    return () => window.clearTimeout(timer);
  }, [hydrated, persistEnabled, setSaveStatus, table]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const meta = event.metaKey || event.ctrlKey;
      if (!meta) return;
      if (event.key.toLowerCase() === "z" && !event.shiftKey) {
        event.preventDefault();
        useGeneratorStore.getState().undo();
      }
      if (event.key.toLowerCase() === "z" && event.shiftKey) {
        event.preventDefault();
        useGeneratorStore.getState().redo();
      }
      if (event.key.toLowerCase() === "y") {
        event.preventDefault();
        useGeneratorStore.getState().redo();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    function onEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (importOpen) {
        event.preventDefault();
        setImportOpen(false);
        return;
      }
      if (pendingExample) {
        event.preventDefault();
        setPendingExample(null);
        return;
      }
      if (codeFullscreen) {
        event.preventDefault();
        setCodeFullscreen(false);
        return;
      }
      if (focusMode) {
        event.preventDefault();
        setFocusMode(false);
      }
    }
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [codeFullscreen, focusMode, importOpen, pendingExample, setCodeFullscreen, setFocusMode, setImportOpen, setPendingExample]);

  useEffect(() => {
    return () => {
      delete document.documentElement.dataset.focusMode;
    };
  }, []);

  if (!hydrated) {
    return (
      <div id="generator" tabIndex={-1} className="flex min-h-[70vh] scroll-mt-20 flex-col gap-3 outline-none" data-testid="generator">
        <div className="rounded-lg border border-border bg-white p-6 text-sm text-muted-foreground">
          Loading generator…
        </div>
      </div>
    );
  }

  return (
    <div
      id="generator"
      tabIndex={-1}
      className={`flex scroll-mt-20 flex-col gap-3 outline-none ${focusMode ? "h-dvh min-h-0 py-2" : "min-h-[70vh]"}`}
      data-testid="generator"
    >
      {hydrated && table.sourceKind === "restored" && pathname.startsWith("/convert") ? (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-muted/40 px-3 py-2 text-sm"
          data-testid="restored-workspace"
        >
          <p>Your current table has been restored from this browser.</p>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => useGeneratorStore.getState().newTable()}>
              Start fresh
            </Button>
            <Button size="sm" variant="outline" onClick={() => setImportOpen(true)}>
              Import new data
            </Button>
          </div>
        </div>
      ) : null}
      <GeneratorToolbar />
      <div className="flex gap-1 lg:hidden" role="tablist" aria-label="Generator modes">
        {(["edit", "style", "code"] as const).map((mode) => (
          <Button
            key={mode}
            size="sm"
            variant={mobileMode === mode ? "default" : "outline"}
            onClick={() => setMobileMode(mode)}
            data-testid={`mode-${mode}`}
          >
            {mode === "edit" ? "Edit" : mode === "style" ? "Style" : "Code"}
          </Button>
        ))}
      </div>
      <div className={`grid min-h-0 gap-3 lg:grid-cols-[auto_minmax(0,1fr)_auto] ${focusMode ? "h-full min-h-0" : "h-[min(74vh,800px)] min-h-[520px]"}`}>
        <div className={`${mobileMode === "style" ? "block" : "hidden"} min-h-0 lg:block`}>
          {settingsCollapsed ? (
            <>
              <CollapsedPanelRail panel="settings" onShow={() => setSettingsCollapsed(false)} />
              <div className="lg:hidden">
                <GeneratorSidebar />
              </div>
            </>
          ) : (
            <div className="h-full lg:w-[280px]">
              <GeneratorSidebar />
            </div>
          )}
        </div>
        <div className={`${mobileMode === "edit" ? "flex" : "hidden"} min-h-0 min-w-0 flex-col lg:flex`}>
          <TableEditor />
        </div>
        <div className={`${mobileMode === "code" ? "block" : "hidden"} min-h-0 min-w-0 lg:block`}>
          {codeCollapsed ? (
            <>
              <CollapsedPanelRail panel="code" onShow={() => setCodeCollapsed(false)} />
              <div className="lg:hidden">
                <CodePanel />
              </div>
            </>
          ) : (
            <div className="h-full min-w-0 lg:w-[min(380px,100%)] xl:w-[400px]">
              <CodePanel />
            </div>
          )}
        </div>
      </div>
      <p className={`flex items-start gap-2 text-[13px] leading-5 text-muted-foreground ${focusMode ? "hidden" : ""}`}>
        <Shield className="mt-0.5 size-3.5 shrink-0 text-brand-dark" aria-hidden="true" />
        Your data stays private. All table editing and file processing happens in your browser.
      </p>
      <ImportDialog />
      <Dialog open={Boolean(pendingExample)} onOpenChange={() => setPendingExample(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Replace current table?</DialogTitle>
            <DialogDescription>
              Opening this example will replace the table currently saved in this browser.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                const exampleId = searchParams.get("example");
                if (exampleId) window.sessionStorage.setItem(APPLIED_EXAMPLE_SESSION_KEY, exampleId);
                setPendingExample(null);
              }}
            >
              Keep current table
            </Button>
            <Button
              data-testid="confirm-open-example"
              onClick={() => {
                if (pendingExample) {
                  backupTable(serializeTable(table));
                  loadTable(pendingExample);
                }
                const exampleId = searchParams.get("example");
                if (exampleId) window.sessionStorage.setItem(APPLIED_EXAMPLE_SESSION_KEY, exampleId);
                setPendingExample(null);
              }}
            >
              Open example
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
