import { motion } from "framer-motion";

const features = [
  {
    icon: "01",
    title: "Instant UI Concepts",
    description: "Turn rough product thoughts into polished visual concepts in seconds.",
  },
  {
    icon: "02",
    title: "Style Exploration",
    description: "Experiment with premium visual styles and discover the strongest direction fast.",
  },
  {
    icon: "03",
    title: "Design Inspiration",
    description: "Use structured copy, palettes, and section ideas to kickstart your next build.",
  },
];

export function About() {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-5xl"
      >
        <h1 className="text-3xl font-semibold text-white sm:text-4xl">What is AI UI Remix Lab?</h1>
        <p className="mt-4 text-white/75">
          AI UI Remix Lab helps creators transform a single prompt into practical design directions.
          Instead of guessing what a product could look like, you receive curated concepts with
          structure, copy tone, and visual systems.
        </p>
        <p className="mt-4 text-white/75">
          It is built for founders, designers, and developers who need premium inspiration before
          implementation. Pick a style, generate instantly, and save your strongest ideas for later.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_0_30px_rgba(139,92,246,0.15)] backdrop-blur-xl"
            >
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-cyan-300/50 bg-cyan-500/10 text-xs font-semibold text-cyan-100">
                {feature.icon}
              </div>
              <h2 className="mt-4 text-lg font-semibold text-white">{feature.title}</h2>
              <p className="mt-2 text-sm text-white/70">{feature.description}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-purple-300/20 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 p-8 text-center">
          <p className="text-xl font-medium text-white">Start creating your next interface idea</p>
        </div>
      </motion.div>
    </section>
  );
}
