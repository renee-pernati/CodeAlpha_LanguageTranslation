/**
 * Core domain types shared across the LinguaFlow AI frontend.
 */

export interface Language {
  code: string;
  name: string;
}

export interface TranslationRequestPayload {
  text: string;
  source: string;
  target: string;
}

export interface TranslationResponsePayload {
  translated: string;
  source: string;
  target: string;
  detected_language: string | null;
  original_text: string;
  character_count: number;
}

export interface DetectionResponsePayload {
  detected_language: string;
  confidence: number | null;
}

export interface LanguagesResponsePayload {
  count: number;
  languages: Language[];
}

export interface ApiErrorPayload {
  error: boolean;
  message: string;
  status_code: number;
}

/**
 * A single entry saved to the user's translation history.
 * Persisted entirely client-side (localStorage) — no account required.
 */
export interface HistoryEntry {
  id: string;
  originalText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
  detectedLanguage: string | null;
  createdAt: string; // ISO timestamp
  isFavorite: boolean;
}

export type ThemeMode = "dark" | "light";

export interface TranslateFormState {
  sourceText: string;
  sourceLang: string;
  targetLang: string;
  isTranslating: boolean;
  isDetecting: boolean;
}
