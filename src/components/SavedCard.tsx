import { motion } from "framer-motion";
import type { RemixResult } from "../types";

type SavedCardProps = {
  remix: RemixResult;
  onDelete: (id: string) => void;
};

export function SavedCard({ remix, onDelete }: SavedCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_0_30px_rgba(139,92,246,0.15)] backdrop-blur-xl"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-white">{remix.title}</h3>
          <p className="mt-2 text-sm text-white/70">{remix.prompt}</p>
        </div>
        <span className="rounded-full border border-cyan-300/40 bg-cyan-400/10 px-3 py-1 text-xs capitalize text-cyan-100">
          {remix.style}
        </span>
      </div>

      <div className="mb-4 flex gap-2">
        {remix.colors.map((color) => (
          <span
            key={color}
            className="h-6 w-6 rounded-md border border-white/20"
            style={{ backgroundColor: color }}
            title={color}
          />
        ))}
      </div>

      <p className="mb-4 text-sm text-white/80">CTA: {remix.buttonText}</p>

      <button
        onClick={() => onDelete(remix.id)}
        className="rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-1.5 text-sm text-red-200 transition hover:bg-red-500/20"
      >
        Delete
      </button>
    </motion.article>
  );
}
