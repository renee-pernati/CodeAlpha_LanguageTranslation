import { History as HistoryIcon } from "lucide-react";
import type { HistoryEntry, Language } from "@/types";
import { HistoryItem } from "./HistoryItem";
import { EmptyState } from "@/components/ui/EmptyState";

interface HistoryListProps {
  entries: HistoryEntry[];
  languages: Language[];
  onToggleFavorite: (id: string) => void;
  onRemove: (id: string) => void;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function HistoryList({
  entries,
  languages,
  onToggleFavorite,
  onRemove,
  emptyTitle = "No translations yet",
  emptyDescription = "Everything you translate will show up here automatically.",
}: HistoryListProps) {
  if (entries.length === 0) {
    return <EmptyState icon={HistoryIcon} title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="space-y-3">
      {entries.map((entry) => (
        <HistoryItem
          key={entry.id}
          entry={entry}
          languages={languages}
          onToggleFavorite={onToggleFavorite}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}
