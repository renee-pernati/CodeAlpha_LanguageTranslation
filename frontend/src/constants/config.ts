export const API_BASE_URL: string =
  (import.meta.env.VITE_API_BASE_URL as string) || "http://localhost:8000/api";

export const APP_NAME = "LinguaFlow AI";
export const APP_TAGLINE = "Speak any language, instantly.";

export const MAX_TEXT_LENGTH = 5000;

export const STORAGE_KEYS = {
  THEME: "linguaflow_theme",
  HISTORY: "linguaflow_history",
  RECENT_LANGUAGES: "linguaflow_recent_languages",
} as const;

export const HISTORY_LIMIT = 50;

export const DEBOUNCE_MS = 550;

export const DEFAULT_SOURCE_LANG = "auto";
export const DEFAULT_TARGET_LANG = "es";
