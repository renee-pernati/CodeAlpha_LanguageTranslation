import { useState } from "react";
import toast from "react-hot-toast";
import { Check, Copy, Download, Heart, Volume2 } from "lucide-react";
import type { Language } from "@/types";
import { LanguageSelector } from "@/components/language/LanguageSelector";
import { LoadingDots } from "@/components/ui/LoadingDots";
import { copyToClipboard, downloadTextFile, cn } from "@/utils";
import { speakText, isSpeechSynthesisSupported } from "@/services";

interface TargetPanelProps {
  languages: Language[];
  targetLang: string;
  onLanguageChange: (code: string) => void;
  translatedText: string;
  isTranslating: boolean;
  error: string | null;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function TargetPanel({
  languages,
  targetLang,
  onLanguageChange,
  translatedText,
  isTranslating,
  error,
  isFavorite,
  onToggleFavorite,
}: TargetPanelProps) {
  const [copied, setCopied] = useState(false);
  const speechSupported = isSpeechSynthesisSupported();

  async function handleCopy() {
    if (!translatedText) return;
    const success = await copyToClipboard(translatedText);
    if (success) {
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 1800);
    } else {
      toast.error("Couldn't copy to clipboard");
    }
  }

  function handleDownload() {
    if (!translatedText) return;
    downloadTextFile(translatedText, `linguaflow-translation-${targetLang}.txt`);
    toast.success("Download started");
  }

  function handleSpeak() {
    if (!translatedText) return;
    speakText(translatedText, targetLang);
  }

  return (
    <div className="glass-card relative flex h-full flex-col p-5">
      <div className="flex items-end justify-between gap-3">
        <div className="w-full max-w-[220px]">
          <LanguageSelector
            label="To"
            languages={languages}
            value={targetLang}
            onChange={onLanguageChange}
          />
        </div>

        {translatedText && !isTranslating && (
          <div className="flex items-center gap-1.5 pb-0.5">
            <button
              type="button"
              onClick={onToggleFavorite}
              title="Save to favorites"
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
              className={cn("icon-btn", isFavorite && "border-flow-magenta/40 text-flow-magenta")}
            >
              <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
            </button>
            {speechSupported && (
              <button
                type="button"
                onClick={handleSpeak}
                title="Listen to translation"
                aria-label="Listen to translation"
                className="icon-btn"
              >
                <Volume2 size={16} />
              </button>
            )}
            <button
              type="button"
              onClick={handleDownload}
              title="Download translation"
              aria-label="Download translation"
              className="icon-btn"
            >
              <Download size={16} />
            </button>
            <button
              type="button"
              onClick={handleCopy}
              title="Copy translation (Ctrl+Shift+C)"
              aria-label="Copy translation"
              className="icon-btn"
            >
              {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 h-40 flex-1 overflow-y-auto md:h-56">
        {isTranslating ? (
          <div className="flex h-full items-center justify-center">
            <LoadingDots />
          </div>
        ) : error ? (
          <p className="text-sm text-rose-400">{error}</p>
        ) : translatedText ? (
          <p className="whitespace-pre-wrap text-lg leading-relaxed">{translatedText}</p>
        ) : (
          <p className="text-lg leading-relaxed text-muted/60">Your translation will appear here.</p>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border/10 pt-3">
        <span className="text-xs text-muted">Powered by LinguaFlow AI</span>
      </div>
    </div>
  );
}
