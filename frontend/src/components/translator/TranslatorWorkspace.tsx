import { useState } from "react";
import { Wand2 } from "lucide-react";
import { SourcePanel } from "./SourcePanel";
import { TargetPanel } from "./TargetPanel";
import { SwapButton } from "@/components/language/SwapButton";
import { FlowRibbon } from "@/components/background/FlowRibbon";
import { useLanguages, useTranslate, useHistory, useSpeechRecognition, useKeyboardShortcuts, useTheme } from "@/hooks";
import { copyToClipboard } from "@/utils";
import toast from "react-hot-toast";
import { DEFAULT_SOURCE_LANG, DEFAULT_TARGET_LANG } from "@/constants";

export function TranslatorWorkspace() {
  const { languages } = useLanguages();
  const { history, toggleFavorite } = useHistory();
  const { toggleTheme } = useTheme();

  const [sourceLang, setSourceLang] = useState(DEFAULT_SOURCE_LANG);
  const [targetLang, setTargetLang] = useState(DEFAULT_TARGET_LANG);
  const [sourceText, setSourceText] = useState("");

  const {
    translatedText,
    detectedLanguage,
    isTranslating,
    error,
    activeEntryId,
    runTranslation,
    reset,
  } = useTranslate();

  const { isListening, toggleListening } = useSpeechRecognition((transcript) => {
    setSourceText(transcript);
  });

  function handleTranslate() {
    void runTranslation(sourceText, sourceLang, targetLang);
  }

  function handleSwap() {
    if (sourceLang === "auto") {
      toast.error("Pick a specific source language before swapping.");
      return;
    }
    const newSource = targetLang;
    const newTarget = sourceLang;
    setSourceLang(newSource);
    setTargetLang(newTarget);
    setSourceText(translatedText);
    reset();
  }

  function handleTextChange(value: string) {
    setSourceText(value);
    if (!value.trim()) reset();
  }

  const activeEntry = history.find((entry) => entry.id === activeEntryId);

  useKeyboardShortcuts({
    onTranslate: handleTranslate,
    onSwap: handleSwap,
    onCopy: () => {
      if (translatedText) void copyToClipboard(translatedText);
    },
    onClear: () => handleTextChange(""),
    onToggleTheme: toggleTheme,
  });

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="relative grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
        <SourcePanel
          languages={languages}
          sourceLang={sourceLang}
          onLanguageChange={setSourceLang}
          text={sourceText}
          onTextChange={handleTextChange}
          isListening={isListening}
          onToggleMic={() => toggleListening(sourceLang)}
          detectedLanguage={detectedLanguage}
        />

        <div className="hidden flex-col items-center justify-center gap-2 md:flex">
          <FlowRibbon orientation="vertical" className="h-40 w-16 opacity-80" />
          <SwapButton onSwap={handleSwap} disabled={sourceLang === "auto"} />
        </div>

        <div className="flex items-center justify-center gap-3 md:hidden">
          <FlowRibbon orientation="horizontal" className="h-10 w-32 opacity-80" />
          <SwapButton onSwap={handleSwap} disabled={sourceLang === "auto"} />
        </div>

        <TargetPanel
          languages={languages}
          targetLang={targetLang}
          onLanguageChange={setTargetLang}
          translatedText={translatedText}
          isTranslating={isTranslating}
          error={error}
          isFavorite={Boolean(activeEntry?.isFavorite)}
          onToggleFavorite={() => activeEntryId && toggleFavorite(activeEntryId)}
        />
      </div>

      <div className="mt-5 flex justify-center">
        <button
          type="button"
          onClick={handleTranslate}
          disabled={isTranslating || !sourceText.trim()}
          className="btn-primary w-full max-w-xs"
        >
          <Wand2 size={17} />
          {isTranslating ? "Translating…" : "Translate"}
        </button>
      </div>
    </div>
  );
}
