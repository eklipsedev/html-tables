import { restoreTable, serializeTable, type TableModel } from "@/lib/table-engine";

export const STORAGE_KEY = "htmltables.generator.v1";
export const PREFS_KEY = "htmltables.generator.prefs.v1";

export type PersistencePrefs = {
  enabled: boolean;
};

export function canUseStorage(): boolean {
  try {
    const key = "__htmltables_probe__";
    window.localStorage.setItem(key, "1");
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function loadPrefs(): PersistencePrefs {
  if (!canUseStorage()) return { enabled: true };
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return { enabled: true };
    const parsed = JSON.parse(raw) as PersistencePrefs;
    return { enabled: parsed.enabled !== false };
  } catch {
    return { enabled: true };
  }
}

export function savePrefs(prefs: PersistencePrefs): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

export function loadSavedTable(): TableModel | null {
  if (!canUseStorage()) return null;
  return restoreTable(window.localStorage.getItem(STORAGE_KEY));
}

export function saveTable(table: TableModel): string {
  if (!canUseStorage()) {
    throw new Error("Storage unavailable");
  }
  const serialized = serializeTable(table);
  window.localStorage.setItem(STORAGE_KEY, serialized);
  return new Date().toISOString();
}

export function clearSavedTable(): void {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function backupTable(serialized: string): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem("htmltables.generator.backup.v1", serialized);
}

export function loadTableBackup(): string | null {
  if (!canUseStorage()) return null;
  return window.localStorage.getItem("htmltables.generator.backup.v1");
}
