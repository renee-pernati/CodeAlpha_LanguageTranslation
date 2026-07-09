import { useEffect } from "react";

interface ShortcutHandlers {
  onTranslate?: () => void;
  onSwap?: () => void;
  onCopy?: () => void;
  onClear?: () => void;
  onToggleTheme?: () => void;
  onShowHelp?: () => void;
}

/** Binds the app's global keyboard shortcuts. See constants/shortcuts.ts for the legend. */
export function useKeyboardShortcuts(handlers: ShortcutHandlers) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isMod = event.ctrlKey || event.metaKey;
      if (!isMod) return;

      const key = event.key.toLowerCase();

      if (key === "enter" && handlers.onTranslate) {
        event.preventDefault();
        handlers.onTranslate();
        return;
      }

      if (key === "/" && handlers.onShowHelp) {
        event.preventDefault();
        handlers.onShowHelp();
        return;
      }

      if (event.shiftKey && key === "x" && handlers.onSwap) {
        event.preventDefault();
        handlers.onSwap();
        return;
      }

      if (event.shiftKey && key === "c" && handlers.onCopy) {
        event.preventDefault();
        handlers.onCopy();
        return;
      }

      if (event.shiftKey && key === "k" && handlers.onClear) {
        event.preventDefault();
        handlers.onClear();
        return;
      }

      if (event.shiftKey && key === "d" && handlers.onToggleTheme) {
        event.preventDefault();
        handlers.onToggleTheme();
        return;
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlers]);
}
