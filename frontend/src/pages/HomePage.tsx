import { Hero } from "@/components/home/Hero";
import { FeatureHighlights } from "@/components/home/FeatureHighlights";
import { TranslatorWorkspace } from "@/components/translator/TranslatorWorkspace";

export function HomePage() {
  return (
    <div>
      <Hero />
      <div className="px-5">
        <TranslatorWorkspace />
      </div>
      <FeatureHighlights />
    </div>
  );
}
