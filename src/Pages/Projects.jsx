import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import SectionHeader from "../components/SectionHeader";

const projects = [
  {
    title: "AI Document Summarizer",
    description: "Transformer-based long document summarization using extractive and abstractive techniques.",
    github: "https://github.com/AkashKumar2000",
    demo: "",
    slug: "ai-document-summarizer",
    category: "ai",
  },
  {
    title: "TubeTalkie",
    description: "YouTube chatbot — chat with any YouTube video, build it yourself.",
    github: "https://github.com/AkashKumar2000/TubeTalkie",
    demo: "https://tubetalkie-production.up.railway.app/",
    slug: "tubetalkie",
    category: "genai",
  },
];

const filters = [
  { key: "all", label: "All" },
  { key: "ds", label: "Data Science" },
  { key: "ai", label: "AI Engineering" },
  { key: "genai", label: "Gen AI" },
];

export default function Projects() {
  const [active, setActive] = useState("all");

  const filtered = projects.filter((p) => active === "all" || p.category === active);

  return (
    <section className="py-24 px-6 bg-white dark:bg-gray-900 max-w-7xl mx-auto">
      <SectionHeader num="04" title="Projects" />

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-10">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setActive(f.key)}
            className={`font-mono text-xs tracking-[1px] uppercase px-4 py-2 border transition-all duration-200
              ${active === f.key
                ? "border-cyan-400 text-cyan-400 bg-cyan-400/5"
                : "border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-cyan-400 hover:text-cyan-400"
              }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="grid md:grid-cols-2 gap-5"
        >
          {filtered.length === 0 ? (
            <p className="text-gray-400 font-mono text-sm col-span-2">No projects in this category yet.</p>
          ) : (
            filtered.map((p) => <ProjectCard key={p.slug} project={p} />)
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
