import { motion } from "framer-motion";

type PreviewCardProps = {
  title: string;
  imageUrl?: string;
};

export function PreviewCard({ title, imageUrl }: PreviewCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_0_30px_rgba(139,92,246,0.15)] backdrop-blur-xl"
    >
      <div className="rounded-xl border border-white/10 bg-[#11111a] p-3">
        <div className="mb-3 h-2 w-1/2 rounded-full bg-white/20" />
        <div className="mb-2 h-2 w-2/3 rounded-full bg-white/15" />
        <div className="mb-3 h-2 w-1/3 rounded-full bg-white/10" />
        <div className="relative mb-3 h-24 overflow-hidden rounded-lg border border-white/10">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`${title} reference`}
              className="h-full w-full object-cover opacity-80"
              loading="lazy"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-purple-500/15 to-cyan-500/10" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f]/45 to-transparent" />
        </div>
        <div className="h-8 w-24 rounded-lg bg-purple-400/30" />
      </div>
      <p className="mt-4 text-sm font-medium text-white/90">{title}</p>
    </motion.article>
  );
}
