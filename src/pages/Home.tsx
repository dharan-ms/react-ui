import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { PromptBox } from "../components/PromptBox";
import { StyleSelector } from "../components/StyleSelector";
import type { StyleType } from "../types";
import { generateRemix } from "../utils/generateRemix";

const examplePrompts = [
  "AI finance app",
  "Gaming dashboard",
  "Luxury travel website",
  "Music streaming app",
];

export function Home() {
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState<StyleType>("modern");
  const [error, setError] = useState("");

  const handleGenerate = () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt");
      return;
    }

    const remix = generateRemix(prompt.trim(), style);
    navigate("/results", { state: remix });
  };

  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(139,92,246,0.22),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.2),transparent_25%),radial-gradient(circle_at_50%_80%,rgba(168,85,247,0.12),transparent_30%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex min-h-[calc(100vh-10rem)] w-full max-w-4xl flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-6 text-center shadow-[0_0_40px_rgba(139,92,246,0.2)] backdrop-blur-xl sm:p-10"
      >
        <h1 className="max-w-3xl bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-3xl font-semibold leading-tight text-transparent sm:text-5xl">
          Remix your idea into beautiful UI concepts
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-white/70 sm:text-lg">
          Turn one prompt into style directions, layouts, colors, fonts, and section ideas.
        </p>

        <div className="mt-10 w-full space-y-6">
          <PromptBox
            value={prompt}
            onChange={(value) => {
              setPrompt(value);
              if (error) setError("");
            }}
          />

          <StyleSelector selected={style} onSelect={setStyle} />

          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGenerate}
              className="rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.35)]"
            >
              Generate Remix
            </motion.button>
            {error ? <p className="text-sm text-red-400">{error}</p> : null}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs uppercase tracking-[0.16em] text-white/50">Examples:</span>
            {examplePrompts.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setPrompt(`Create a landing page for a ${item}`);
                  setError("");
                }}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/75 transition hover:border-white/30 hover:text-white"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
