import { Trash2 } from "lucide-react";
import { useHistory, useLanguages } from "@/hooks";
import { HistoryList } from "@/components/history/HistoryList";

export function HistoryPage() {
  const { history, toggleFavorite, removeEntry, clearAll } = useHistory();
  const { languages } = useLanguages();

  return (
    <div className="mx-auto max-w-3xl px-5 pt-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Translation history</h1>
          <p className="mt-1 text-sm text-muted">Saved locally on this device — never on a server.</p>
        </div>
        {history.length > 0 && (
          <button
            type="button"
            onClick={clearAll}
            className="btn-ghost gap-1.5 text-sm text-rose-400 hover:bg-rose-400/10"
          >
            <Trash2 size={14} />
            Clear all
          </button>
        )}
      </div>

      <HistoryList
        entries={history}
        languages={languages}
        onToggleFavorite={toggleFavorite}
        onRemove={removeEntry}
      />
    </div>
  );
}
