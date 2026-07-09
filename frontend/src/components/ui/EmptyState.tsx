import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function EmptyState({ icon: Icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border/15 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface/[0.06]">
        <Icon size={22} className="text-muted" />
      </div>
      <h3 className="font-display text-base font-semibold">{title}</h3>
      <p className="max-w-xs text-sm text-muted">{description}</p>
    </div>
  );
}
