export interface ShortcutDef {
  keys: string[];
  description: string;
}

/** Displayed in the Keyboard Shortcuts help panel and wired up in useKeyboardShortcuts. */
export const KEYBOARD_SHORTCUTS: ShortcutDef[] = [
  { keys: ["Ctrl", "Enter"], description: "Translate text" },
  { keys: ["Ctrl", "Shift", "X"], description: "Swap languages" },
  { keys: ["Ctrl", "Shift", "C"], description: "Copy translation" },
  { keys: ["Ctrl", "Shift", "K"], description: "Clear text" },
  { keys: ["Ctrl", "/"], description: "Show keyboard shortcuts" },
  { keys: ["Ctrl", "Shift", "D"], description: "Toggle dark / light mode" },
];
