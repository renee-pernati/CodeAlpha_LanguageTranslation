import { cn } from "@/utils";
import { MAX_TEXT_LENGTH } from "@/constants";

export function CharacterCounter({ count }: { count: number }) {
  const isNearLimit = count > MAX_TEXT_LENGTH * 0.9;
  const isOverLimit = count > MAX_TEXT_LENGTH;

  return (
    <span
      className={cn(
        "font-mono text-xs tabular-nums text-muted",
        isNearLimit && "text-amber-400",
        isOverLimit && "text-rose-400"
      )}
    >
      {count.toLocaleString()} / {MAX_TEXT_LENGTH.toLocaleString()}
    </span>
  );
}
