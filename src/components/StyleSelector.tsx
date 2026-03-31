import { motion } from "framer-motion";
import type { StyleType } from "../types";

type StyleSelectorProps = {
  selected: StyleType;
  onSelect: (style: StyleType) => void;
};

const styleOptions: StyleType[] = ["minimal", "dark", "glass", "neon", "luxury", "modern"];

export function StyleSelector({ selected, onSelect }: StyleSelectorProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {styleOptions.map((style) => {
        const isActive = selected === style;

        return (
          <motion.button
            key={style}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(style)}
            className={`rounded-full border px-4 py-2 text-sm font-medium capitalize transition-all duration-300 ${
              isActive
                ? "border-cyan-300/80 bg-cyan-400/10 text-cyan-100 shadow-[0_0_30px_rgba(56,189,248,0.3)]"
                : "border-white/15 bg-white/5 text-white/75 hover:-translate-y-1 hover:border-white/30 hover:text-white"
            }`}
          >
            {style}
          </motion.button>
        );
      })}
    </div>
  );
}
