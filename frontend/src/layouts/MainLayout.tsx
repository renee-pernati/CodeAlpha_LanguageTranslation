import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AuroraBackground } from "@/components/background/AuroraBackground";
import { KeyboardShortcutsModal } from "@/components/modals/KeyboardShortcutsModal";
import { useKeyboardShortcuts } from "@/hooks";

export function MainLayout() {
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  useKeyboardShortcuts({
    onShowHelp: () => setShortcutsOpen((prev) => !prev),
  });

  return (
    <div className="relative flex min-h-screen flex-col">
      <AuroraBackground />
      <Navbar onShowShortcuts={() => setShortcutsOpen(true)} />

      <main className="flex-1 pb-16">
        <Outlet />
      </main>

      <Footer />

      <KeyboardShortcutsModal isOpen={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />

      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "rgb(var(--color-surface-strong))",
            color: "rgb(var(--color-text))",
            border: "1px solid rgba(148, 152, 176, 0.15)",
            borderRadius: "12px",
            fontSize: "14px",
          },
        }}
      />
    </div>
  );
}
