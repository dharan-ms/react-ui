import { useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { PreviewCard } from "../components/PreviewCard";
import { PaletteCard } from "../components/PaletteCard";
import { TypographyCard } from "../components/TypographyCard";
import { SectionList } from "../components/SectionList";
import { CopySuggestions } from "../components/CopySuggestions";
import type { RemixResult } from "../types";
import { saveRemix } from "../utils/localStorage";

const previewImageSets: Record<RemixResult["style"], string[]> = {
  minimal: [
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
  ],
  dark: [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
  ],
  glass: [
    "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  ],
  neon: [
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
  ],
  luxury: [
    "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=1200&q=80",
  ],
  modern: [
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
  ],
};

export function Results() {
  const location = useLocation();
  const remix = location.state as RemixResult | undefined;
  const [savedMessage, setSavedMessage] = useState("");

  if (!remix) return <Navigate to="/" replace />;

  const onSave = () => {
    saveRemix(remix);
    setSavedMessage("Saved successfully");
    window.setTimeout(() => setSavedMessage(""), 1800);
  };

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-6xl space-y-10"
      >
        <header className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
          <h1 className="text-2xl font-semibold text-white sm:text-4xl">{remix.title}</h1>
          <p className="mt-3 text-white/70">{remix.subtitle}</p>
          <button className="mt-6 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 px-5 py-2.5 text-sm font-medium text-white">
            {remix.buttonText}
          </button>
        </header>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">Preview Concepts</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {remix.previews.map((title, index) => (
              <PreviewCard
                key={title}
                title={title}
                imageUrl={previewImageSets[remix.style][index % previewImageSets[remix.style].length]}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">Color Palette</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {remix.colors.map((color) => (
              <PaletteCard key={color} color={color} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">Typography</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <TypographyCard label="Heading Font" font={remix.fonts.heading} />
            <TypographyCard label="Body Font" font={remix.fonts.body} />
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">Suggested Sections</h2>
          <SectionList sections={remix.sections} />
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">Copy Suggestions</h2>
          <CopySuggestions heading={remix.title} subtitle={remix.subtitle} cta={remix.buttonText} />
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onSave}
              className="rounded-xl border border-cyan-300/60 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-100 transition hover:scale-[1.02]"
            >
              Save Remix
            </button>
            {savedMessage ? <p className="text-sm text-emerald-300">{savedMessage}</p> : null}
          </div>
        </section>
      </motion.div>
    </section>
  );
}
