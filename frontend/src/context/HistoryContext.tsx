import { createContext, useCallback, useMemo, useState, type ReactNode } from "react";
import type { HistoryEntry } from "@/types";
import {
  getHistory,
  addHistoryEntry,
  removeHistoryEntry,
  toggleFavoriteEntry,
  clearHistory,
} from "@/services";
import { generateId } from "@/utils";

interface AddHistoryInput {
  originalText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
  detectedLanguage: string | null;
}

interface HistoryContextValue {
  history: HistoryEntry[];
  favorites: HistoryEntry[];
  addEntry: (entry: AddHistoryInput) => string;
  removeEntry: (id: string) => void;
  toggleFavorite: (id: string) => void;
  clearAll: () => void;
}

export const HistoryContext = createContext<HistoryContextValue | undefined>(undefined);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<HistoryEntry[]>(() => getHistory());

  const addEntry = useCallback((entry: AddHistoryInput): string => {
    const newEntry: HistoryEntry = {
      id: generateId(),
      createdAt: new Date().toISOString(),
      isFavorite: false,
      ...entry,
    };
    setHistory(addHistoryEntry(newEntry));
    return newEntry.id;
  }, []);

  const removeEntry = useCallback((id: string) => {
    setHistory(removeHistoryEntry(id));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setHistory(toggleFavoriteEntry(id));
  }, []);

  const clearAll = useCallback(() => {
    clearHistory();
    setHistory([]);
  }, []);

  const favorites = useMemo(() => history.filter((entry) => entry.isFavorite), [history]);

  const value = useMemo(
    () => ({ history, favorites, addEntry, removeEntry, toggleFavorite, clearAll }),
    [history, favorites, addEntry, removeEntry, toggleFavorite, clearAll]
  );

  return <HistoryContext.Provider value={value}>{children}</HistoryContext.Provider>;
}
