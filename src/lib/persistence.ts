import { restoreTable, serializeTable, type TableModel } from "@/lib/table-engine";
import {
  LEGACY_MIGRATION_FLAG,
  readLegacyMigrationInput,
  tableFromLegacyHtml,
} from "@/lib/legacy-storage";

export const STORAGE_KEY = "htmltables.generator.v1";
export const PREFS_KEY = "htmltables.generator.prefs.v1";
export { LEGACY_CODE_KEY, LEGACY_SETTINGS_KEY, LEGACY_STYLES_KEY, LEGACY_MIGRATION_FLAG } from "@/lib/legacy-storage";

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
    if (raw) {
      const parsed = JSON.parse(raw) as PersistencePrefs;
      return { enabled: parsed.enabled !== false };
    }
    const legacy = window.localStorage.getItem("tableSettings");
    if (legacy) {
      const parsed = JSON.parse(legacy) as { autosave?: boolean };
      if (parsed.autosave === false) return { enabled: false };
    }
    return { enabled: true };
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
  const current = restoreTable(window.localStorage.getItem(STORAGE_KEY));
  if (current) return current;
  return migrateLegacyTable();
}

function migrateLegacyTable(): TableModel | null {
  if (!canUseStorage()) return null;
  if (window.localStorage.getItem(LEGACY_MIGRATION_FLAG) === "1") return null;
  const legacy = readLegacyMigrationInput(window.localStorage);
  window.localStorage.setItem(LEGACY_MIGRATION_FLAG, "1");
  if (!legacy) return null;
  try {
    const table = tableFromLegacyHtml(legacy.html, legacy.styles, legacy.settings);
    if (!table) return null;
    window.localStorage.setItem(STORAGE_KEY, serializeTable(table));
    return table;
  } catch {
    return null;
  }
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
