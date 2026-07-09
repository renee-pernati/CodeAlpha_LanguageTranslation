import apiClient from "./apiClient";
import type {
  TranslationRequestPayload,
  TranslationResponsePayload,
  DetectionResponsePayload,
  LanguagesResponsePayload,
} from "@/types";

/** Translate `text` from `source` to `target`. `source` may be 'auto'. */
export async function translateText(
  payload: TranslationRequestPayload
): Promise<TranslationResponsePayload> {
  const { data } = await apiClient.post<TranslationResponsePayload>(
    "/translate",
    payload
  );
  return data;
}

/** Detect the language of a standalone piece of text. */
export async function detectLanguage(
  text: string
): Promise<DetectionResponsePayload> {
  const { data } = await apiClient.post<DetectionResponsePayload>("/detect", {
    text,
  });
  return data;
}

/** Fetch the full list of supported languages from the backend. */
export async function fetchSupportedLanguages(): Promise<LanguagesResponsePayload> {
  const { data } = await apiClient.get<LanguagesResponsePayload>("/languages");
  return data;
}
