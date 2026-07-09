import { Languages, Mic, History, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: Languages,
    title: "133 languages",
    description: "From Afrikaans to Zulu, with automatic language detection built in.",
  },
  {
    icon: Mic,
    title: "Speak or type",
    description: "Voice input and text-to-speech playback, powered by your browser.",
  },
  {
    icon: History,
    title: "History & favorites",
    description: "Every translation is saved locally so you can revisit it anytime.",
  },
  {
    icon: Zap,
    title: "Built for speed",
    description: "Keyboard shortcuts and instant feedback keep you in flow.",
  },
];

export function FeatureHighlights() {
  return (
    <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-4 px-5 sm:grid-cols-2 lg:grid-cols-4">
      {FEATURES.map(({ icon: Icon, title, description }) => (
        <div key={title} className="glass-card p-5">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-flow-gradient-soft">
            <Icon size={17} className="text-flow-cyan" />
          </div>
          <h3 className="font-display text-sm font-semibold">{title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">{description}</p>
        </div>
      ))}
    </div>
  );
}
