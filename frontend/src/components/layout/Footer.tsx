import { APP_NAME } from "@/constants";

export function Footer() {
  return (
    <footer className="border-t border-border/10 py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 text-xs text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {APP_NAME}. Built for the CodeAlpha AI Internship.</p>
        <p>Translation powered by an open translation engine · 100+ languages</p>
      </div>
    </footer>
  );
}
