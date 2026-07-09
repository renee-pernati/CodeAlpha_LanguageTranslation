import { useCallback, useState } from "react";
import toast from "react-hot-toast";
import { translateText, ApiClientError } from "@/services";
import { useHistory } from "./useHistory";
import { MAX_TEXT_LENGTH } from "@/constants";

interface UseTranslateResult {
  translatedText: string;
  detectedLanguage: string | null;
  isTranslating: boolean;
  error: string | null;
  activeEntryId: string | null;
  runTranslation: (text: string, source: string, target: string) => Promise<void>;
  reset: () => void;
}

export function useTranslate(): UseTranslateResult {
  const [translatedText, setTranslatedText] = useState("");
  const [detectedLanguage, setDetectedLanguage] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeEntryId, setActiveEntryId] = useState<string | null>(null);

  const { addEntry } = useHistory();

  const runTranslation = useCallback(
    async (text: string, source: string, target: string) => {
      const trimmed = text.trim();

      if (!trimmed) {
        setTranslatedText("");
        setDetectedLanguage(null);
        setError(null);
        setActiveEntryId(null);
        return;
      }

      if (trimmed.length > MAX_TEXT_LENGTH) {
        const message = `Text exceeds the ${MAX_TEXT_LENGTH}-character limit.`;
        setError(message);
        toast.error(message);
        return;
      }

      setIsTranslating(true);
      setError(null);

      try {
        const response = await translateText({ text: trimmed, source, target });
        setTranslatedText(response.translated);
        setDetectedLanguage(response.detected_language);

        const newId = addEntry({
          originalText: trimmed,
          translatedText: response.translated,
          sourceLanguage: source,
          targetLanguage: target,
          detectedLanguage: response.detected_language,
        });
        setActiveEntryId(newId);
      } catch (err) {
        const message =
          err instanceof ApiClientError
            ? err.message
            : "Translation failed. Please try again.";
        setError(message);
        toast.error(message);
      } finally {
        setIsTranslating(false);
      }
    },
    [addEntry]
  );

  const reset = useCallback(() => {
    setTranslatedText("");
    setDetectedLanguage(null);
    setError(null);
    setActiveEntryId(null);
  }, []);

  return {
    translatedText,
    detectedLanguage,
    isTranslating,
    error,
    activeEntryId,
    runTranslation,
    reset,
  };
}
