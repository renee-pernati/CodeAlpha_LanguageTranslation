import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { KEYBOARD_SHORTCUTS } from "@/constants";

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function KeyboardShortcutsModal({ isOpen, onClose }: KeyboardShortcutsModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard shortcuts"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
            className="glass-card w-full max-w-sm p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Keyboard shortcuts</h2>
              <button type="button" onClick={onClose} className="icon-btn" aria-label="Close">
                <X size={16} />
              </button>
            </div>

            <ul className="space-y-3">
              {KEYBOARD_SHORTCUTS.map((shortcut) => (
                <li key={shortcut.description} className="flex items-center justify-between text-sm">
                  <span className="text-muted">{shortcut.description}</span>
                  <span className="flex gap-1">
                    {shortcut.keys.map((key) => (
                      <kbd
                        key={key}
                        className="rounded-md border border-border/15 bg-surface/[0.06] px-2 py-0.5 font-mono text-[11px]"
                      >
                        {key}
                      </kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
