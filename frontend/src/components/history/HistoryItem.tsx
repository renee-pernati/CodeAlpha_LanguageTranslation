import { Heart, Trash2, Volume2 } from "lucide-react";
import type { HistoryEntry, Language } from "@/types";
import { formatTimestamp, cn } from "@/utils";
import { speakText, isSpeechSynthesisSupported } from "@/services";

interface HistoryItemProps {
  entry: HistoryEntry;
  languages: Language[];
  onToggleFavorite: (id: string) => void;
  onRemove: (id: string) => void;
}

function languageName(code: string | null, languages: Language[]): string {
  if (!code) return "—";
  return languages.find((lang) => lang.code === code)?.name ?? code;
}

export function HistoryItem({ entry, languages, onToggleFavorite, onRemove }: HistoryItemProps) {
  const sourceLabel =
    entry.sourceLanguage === "auto"
      ? `Auto (${languageName(entry.detectedLanguage, languages)})`
      : languageName(entry.sourceLanguage, languages);

  return (
    <div className="glass-card flex flex-col gap-3 p-4">
      <div className="flex items-center justify-between text-xs text-muted">
        <span className="font-medium">
          {sourceLabel} → {languageName(entry.targetLanguage, languages)}
        </span>
        <span>{formatTimestamp(entry.createdAt)}</span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <p className="text-sm text-muted">{entry.originalText}</p>
        <p className="text-sm font-medium">{entry.translatedText}</p>
      </div>

      <div className="flex items-center justify-end gap-1.5 border-t border-border/10 pt-2.5">
        {isSpeechSynthesisSupported() && (
          <button
            type="button"
            onClick={() => speakText(entry.translatedText, entry.targetLanguage)}
            title="Listen"
            aria-label="Listen to translation"
            className="icon-btn h-8 w-8"
          >
            <Volume2 size={14} />
          </button>
        )}
        <button
          type="button"
          onClick={() => onToggleFavorite(entry.id)}
          title={entry.isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-label="Toggle favorite"
          className={cn("icon-btn h-8 w-8", entry.isFavorite && "border-flow-magenta/40 text-flow-magenta")}
        >
          <Heart size={14} fill={entry.isFavorite ? "currentColor" : "none"} />
        </button>
        <button
          type="button"
          onClick={() => onRemove(entry.id)}
          title="Delete"
          aria-label="Delete entry"
          className="icon-btn h-8 w-8 hover:border-rose-400/40 hover:text-rose-400"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
