import { useHistory, useLanguages } from "@/hooks";
import { HistoryList } from "@/components/history/HistoryList";

export function FavoritesPage() {
  const { favorites, toggleFavorite, removeEntry } = useHistory();
  const { languages } = useLanguages();

  return (
    <div className="mx-auto max-w-3xl px-5 pt-10">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold">Favorites</h1>
        <p className="mt-1 text-sm text-muted">Translations you've starred for quick reference.</p>
      </div>

      <HistoryList
        entries={favorites}
        languages={languages}
        onToggleFavorite={toggleFavorite}
        onRemove={removeEntry}
        emptyTitle="No favorites yet"
        emptyDescription="Tap the heart icon on any translation to save it here."
      />
    </div>
  );
}
