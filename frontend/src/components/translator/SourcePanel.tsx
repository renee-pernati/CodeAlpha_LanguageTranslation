import { Mic, MicOff, X } from "lucide-react";
import { motion } from "framer-motion";
import type { Language } from "@/types";
import { LanguageSelector } from "@/components/language/LanguageSelector";
import { CharacterCounter } from "./CharacterCounter";
import { cn } from "@/utils";
import { isSpeechRecognitionSupported } from "@/services";

interface SourcePanelProps {
  languages: Language[];
  sourceLang: string;
  onLanguageChange: (code: string) => void;
  text: string;
  onTextChange: (text: string) => void;
  isListening: boolean;
  onToggleMic: () => void;
  detectedLanguage?: string | null;
}

export function SourcePanel({
  languages,
  sourceLang,
  onLanguageChange,
  text,
  onTextChange,
  isListening,
  onToggleMic,
  detectedLanguage = null,
}: SourcePanelProps) {
  const micSupported = isSpeechRecognitionSupported();

  return (
    <div className="glass-card flex h-full flex-col p-5">
      <div className="flex items-end justify-between gap-3">
        <div className="w-full max-w-[220px]">
          <LanguageSelector
            label="From"
            languages={languages}
            value={sourceLang}
            onChange={onLanguageChange}
            allowAutoDetect
            detectedLanguage={detectedLanguage}
          />
        </div>

        <div className="flex items-center gap-1.5 pb-0.5">
          {micSupported && (
            <button
              type="button"
              onClick={onToggleMic}
              title="Speak your text"
              aria-label={isListening ? "Stop listening" : "Start voice input"}
              className={cn(
                "icon-btn relative",
                isListening && "border-flow-magenta/40 text-flow-magenta"
              )}
            >
              {isListening ? <MicOff size={16} /> : <Mic size={16} />}
              {isListening && (
                <motion.span
                  className="absolute inset-0 rounded-lg border border-flow-magenta/50"
                  animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                />
              )}
            </button>
          )}
          {text.length > 0 && (
            <button
              type="button"
              onClick={() => onTextChange("")}
              title="Clear text (Ctrl+Shift+K)"
              aria-label="Clear text"
              className="icon-btn"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <textarea
        value={text}
        onChange={(event) => onTextChange(event.target.value)}
        placeholder="Type, paste, or speak text to translate…"
        className="focus-ring mt-4 h-40 w-full flex-1 resize-none bg-transparent text-lg leading-relaxed placeholder:text-muted/70 md:h-56"
        maxLength={6000}
      />

      <div className="mt-3 flex items-center justify-between border-t border-border/10 pt-3">
        <span className="text-xs text-muted">
          {isListening ? "Listening…" : "Press Ctrl+Enter to translate"}
        </span>
        <CharacterCounter count={text.length} />
      </div>
    </div>
  );
}
