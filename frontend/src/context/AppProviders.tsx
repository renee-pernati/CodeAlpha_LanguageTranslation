import type { ReactNode } from "react";
import { ThemeProvider } from "./ThemeContext";
import { HistoryProvider } from "./HistoryContext";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <HistoryProvider>{children}</HistoryProvider>
    </ThemeProvider>
  );
}
