import { STORAGE_KEYS, HISTORY_LIMIT } from "@/constants";
import type { HistoryEntry, ThemeMode } from "@/types";

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

// --- Theme -----------------------------------------------------------------

export function getStoredTheme(): ThemeMode | null {
  const raw = localStorage.getItem(STORAGE_KEYS.THEME);
  return raw === "dark" || raw === "light" ? raw : null;
}

export function setStoredTheme(theme: ThemeMode): void {
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
}

// --- History -----------------------------------------------------------------

export function getHistory(): HistoryEntry[] {
  return safeParse<HistoryEntry[]>(localStorage.getItem(STORAGE_KEYS.HISTORY), []);
}

export function saveHistory(entries: HistoryEntry[]): void {
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(entries));
}

export function addHistoryEntry(entry: HistoryEntry): HistoryEntry[] {
  const current = getHistory();
  const next = [entry, ...current].slice(0, HISTORY_LIMIT);
  saveHistory(next);
  return next;
}

export function removeHistoryEntry(id: string): HistoryEntry[] {
  const next = getHistory().filter((entry) => entry.id !== id);
  saveHistory(next);
  return next;
}

export function toggleFavoriteEntry(id: string): HistoryEntry[] {
  const next = getHistory().map((entry) =>
    entry.id === id ? { ...entry, isFavorite: !entry.isFavorite } : entry
  );
  saveHistory(next);
  return next;
}

export function clearHistory(): void {
  saveHistory([]);
}

// --- Recent language pairs ---------------------------------------------------

export function getRecentLanguages(): string[] {
  return safeParse<string[]>(localStorage.getItem(STORAGE_KEYS.RECENT_LANGUAGES), []);
}

export function addRecentLanguage(code: string): void {
  const current = getRecentLanguages().filter((c) => c !== code);
  const next = [code, ...current].slice(0, 6);
  localStorage.setItem(STORAGE_KEYS.RECENT_LANGUAGES, JSON.stringify(next));
}
