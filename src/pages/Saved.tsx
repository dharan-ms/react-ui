import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SavedCard } from "../components/SavedCard";
import type { RemixResult } from "../types";
import { deleteRemix, getSavedRemixes } from "../utils/localStorage";

export function Saved() {
  const [remixes, setRemixes] = useState<RemixResult[]>([]);

  useEffect(() => {
    setRemixes(getSavedRemixes());
  }, []);

  const handleDelete = (id: string) => {
    deleteRemix(id);
    setRemixes((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-semibold text-white">Saved Remixes</h1>
        <p className="mt-2 text-white/70">Your collection of generated interface directions.</p>

        {remixes.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">No saved remixes yet</h2>
            <p className="mt-3 text-white/70">Generate and save your first remix.</p>
          </div>
        ) : (
          <motion.div layout className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {remixes.map((remix) => (
                <SavedCard key={remix.id} remix={remix} onDelete={handleDelete} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
