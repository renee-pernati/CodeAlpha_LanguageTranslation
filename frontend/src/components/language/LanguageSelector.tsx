import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search, Sparkles } from "lucide-react";
import type { Language } from "@/types";
import { POPULAR_LANGUAGE_CODES } from "@/constants";
import { cn } from "@/utils";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";

interface LanguageSelectorProps {
  label: string;
  languages: Language[];
  value: string;
  onChange: (code: string) => void;
  allowAutoDetect?: boolean;
  detectedLanguage?: string | null;
}

export function LanguageSelector({
  label,
  languages,
  value,
  onChange,
  allowAutoDetect = false,
  detectedLanguage = null,
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useOnClickOutside(containerRef, () => setIsOpen(false));

  const popularLanguages = useMemo(
    () =>
      POPULAR_LANGUAGE_CODES.map((code) => languages.find((lang) => lang.code === code)).filter(
        (lang): lang is Language => Boolean(lang)
      ),
    [languages]
  );

  const filteredLanguages = useMemo(() => {
    if (!query.trim()) return languages;
    const q = query.trim().toLowerCase();
    return languages.filter(
      (lang) => lang.name.toLowerCase().includes(q) || lang.code.toLowerCase().includes(q)
    );
  }, [languages, query]);

  const selectedName = useMemo(() => {
    if (value === "auto") {
      if (detectedLanguage) {
        const detected = languages.find((lang) => lang.code === detectedLanguage);
        return `Detected: ${detected?.name ?? detectedLanguage}`;
      }
      return "Detect language";
    }
    return languages.find((lang) => lang.code === value)?.name ?? value;
  }, [value, languages, detectedLanguage]);

  function handleSelect(code: string) {
    onChange(code);
    setIsOpen(false);
    setQuery("");
  }

  return (
    <div ref={containerRef} className="relative">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted">
        {label}
      </span>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="focus-ring flex w-full items-center justify-between gap-2 rounded-xl border border-border/10 bg-surface/[0.04] px-3.5 py-2.5 text-left transition-colors hover:bg-surface/10"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-2 truncate font-medium">
          {value === "auto" && <Sparkles size={14} className="shrink-0 text-flow-cyan" />}
          <span className="truncate">{selectedName}</span>
        </span>
        <ChevronDown
          size={16}
          className={cn("shrink-0 text-muted transition-transform", isOpen && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="glass-card absolute left-0 right-0 top-full z-30 mt-2 max-h-80 overflow-hidden rounded-2xl"
          >
            <div className="border-b border-border/10 p-2">
              <div className="flex items-center gap-2 rounded-lg bg-surface/[0.06] px-2.5 py-2">
                <Search size={14} className="text-muted" />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search languages…"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
                />
              </div>
            </div>

            <div className="max-h-64 overflow-y-auto p-2">
              {allowAutoDetect && !query && (
                <button
                  type="button"
                  onClick={() => handleSelect("auto")}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-surface/10",
                    value === "auto" && "bg-surface/10 font-semibold"
                  )}
                >
                  <Sparkles size={14} className="text-flow-cyan" />
                  Detect language
                </button>
              )}

              {!query && popularLanguages.length > 0 && (
                <>
                  <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
                    Popular
                  </p>
                  {popularLanguages.map((lang) => (
                    <button
                      key={`popular-${lang.code}`}
                      type="button"
                      onClick={() => handleSelect(lang.code)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-surface/10",
                        value === lang.code && "bg-surface/10 font-semibold"
                      )}
                    >
                      {lang.name}
                      <span className="font-mono text-[11px] text-muted">{lang.code}</span>
                    </button>
                  ))}
                  <p className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wide text-muted">
                    All languages
                  </p>
                </>
              )}

              {filteredLanguages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleSelect(lang.code)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-surface/10",
                    value === lang.code && "bg-surface/10 font-semibold"
                  )}
                >
                  {lang.name}
                  <span className="font-mono text-[11px] text-muted">{lang.code}</span>
                </button>
              ))}

              {filteredLanguages.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-muted">No languages found.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
