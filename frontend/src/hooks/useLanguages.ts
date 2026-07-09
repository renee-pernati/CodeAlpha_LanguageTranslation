import { useEffect, useState } from "react";
import type { Language } from "@/types";
import { fetchSupportedLanguages } from "@/services";
import { FALLBACK_LANGUAGES } from "@/constants";

export function useLanguages() {
  const [languages, setLanguages] = useState<Language[]>(FALLBACK_LANGUAGES);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    fetchSupportedLanguages()
      .then((response) => {
        if (isMounted && response.languages.length > 0) {
          setLanguages(response.languages);
        }
      })
      .catch(() => {
        // Silently keep the local fallback catalogue — the app stays usable.
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { languages, isLoading };
}
