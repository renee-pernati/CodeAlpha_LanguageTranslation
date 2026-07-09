import { motion } from "framer-motion";
import { Globe2, Sparkles } from "lucide-react";
import { APP_TAGLINE } from "@/constants";

export function Hero() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-10 pt-14 text-center sm:pt-20">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-border/15 bg-surface/[0.05] px-3.5 py-1.5 text-xs font-medium text-muted"
      >
        <Sparkles size={12} className="text-flow-cyan" />
        133 languages · Real-time AI translation
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
      >
        Every language,
        <br />
        <span className="flow-text">one flowing conversation.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg"
      >
        {APP_TAGLINE} Type, paste, or speak — LinguaFlow AI detects the language and
        translates it instantly, in a premium workspace built for speed.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-6 flex items-center justify-center gap-2 text-xs text-muted"
      >
        <Globe2 size={14} />
        No sign-up required · Your history stays on your device
      </motion.div>
    </div>
  );
}
