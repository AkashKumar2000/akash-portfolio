import { motion } from "framer-motion";
import { MessageSquare, Bot, Pen, Rocket, Play, ExternalLink, Github, Activity } from "lucide-react";
import SectionHeader from "./SectionHeader";

const capabilities = [
  {
    icon: <MessageSquare size={18} />,
    headline: "Make any document or video answerable",
    description:
      "Ingest raw content — PDFs, YouTube videos, web pages — chunk it, embed it, and wire a retrieval pipeline so users can ask natural language questions and get grounded answers.",
    tags: ["RAG", "LangChain", "FAISS", "HuggingFace Embeddings"],
    proof: { label: "Built: TubeTalkie · YouTube RAG · Live Demo", href: "https://tubetalkie-production.up.railway.app/" },
  },
  {
    icon: <Bot size={18} />,
    headline: "Build agents that think and act",
    description:
      "Give an LLM tools, memory, and a reasoning loop. The agent decides what to call, in what order, and when it has enough to answer — without hardcoded logic.",
    tags: ["Agentic AI", "LangChain Agents", "Tool Use", "Memory"],
    proof: { label: "Built: Multi-tool agent with memory + reasoning loop", href: "https://github.com/AkashKumar2000/TubeTalkie" },
  },
  {
    icon: <Pen size={18} />,
    headline: "Get reliable, structured output from any LLM",
    description:
      "Design prompts with system context, few-shot examples, and chain-of-thought steps so the model behaves predictably — across GPT-4, Llama, Groq, or Ollama.",
    tags: ["Prompt Engineering", "Few-shot", "CoT", "OpenAI · Groq · Ollama"],
    proof: { label: "Engineered prompts for Groq / Llama 3.1 in production", href: "https://github.com/AkashKumar2000/TubeTalkie" },
  },
  {
    icon: <Rocket size={18} />,
    headline: "Ship LLM apps to production",
    description:
      "Wrap the pipeline in a FastAPI backend, containerize with Docker, and deploy. Real users, real traffic — not just a notebook demo.",
    tags: ["FastAPI", "Docker", "REST API", "Railway"],
    proof: { label: "Shipped: TubeTalkie · FastAPI + Docker + Railway", href: "https://tubetalkie-production.up.railway.app/" },
  },
];

const stats = [
  { value: "3+", label: "LLM Apps Built", sub: "RAG · Agents · APIs" },
  { value: "1", label: "Live in Prod", sub: "TubeTalkie · Railway" },
  { value: "5+", label: "LLMs Used", sub: "GPT-4 · Llama · Groq · Ollama" },
  { value: "RAG\n+ Agents", label: "Core Patterns", sub: "LangChain · Tool Use · Memory" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.12 },
  }),
};

export default function GenAISection() {
  return (
    <section id="genai" className="py-24 px-6 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          num="03"
          title="GenAI Developer"
          color="text-emerald-600 dark:text-emerald-400"
          lineColor="from-emerald-500/20"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-10 max-w-2xl"
        >
          I don't just use GenAI tools — I build with them. Here's what I can
          actually ship.
        </motion.p>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              viewport={{ once: true }}
              className="relative rounded-xl border border-emerald-100 dark:border-emerald-500/15
                bg-white dark:bg-white/[0.02] p-4 overflow-hidden
                hover:border-emerald-300 dark:hover:border-emerald-500/30
                hover:shadow-md hover:shadow-emerald-500/5 transition-all duration-300"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
              <p className="text-2xl font-bold text-emerald-500 dark:text-emerald-400 leading-none mb-1 whitespace-pre-line">
                {stat.value}
              </p>
              <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-0.5">
                {stat.label}
              </p>
              <p className="text-[10px] font-mono text-gray-400 dark:text-gray-500">
                {stat.sub}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.headline}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="group relative rounded-xl border border-emerald-100 dark:border-emerald-500/15
                bg-white dark:bg-white/[0.02]
                hover:border-emerald-400/50 dark:hover:border-emerald-500/40
                hover:shadow-lg hover:shadow-emerald-500/5
                transition-all duration-300 p-6 overflow-hidden"
            >
              {/* Top glow on hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon */}
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 dark:text-emerald-400 mb-4">
                {cap.icon}
              </div>

              {/* Headline */}
              <h3 className="font-semibold text-gray-900 dark:text-white text-base leading-snug mb-2">
                {cap.headline}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3">
                {cap.description}
              </p>

              {/* Proof line */}
              <a
                href={cap.proof.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-500 dark:text-emerald-400
                  hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors mb-4"
              >
                <Activity size={11} />
                {cap.proof.label}
                <ExternalLink size={10} />
              </a>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5">
                {cap.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] tracking-wider uppercase px-2 py-1
                      rounded border border-emerald-100 dark:border-emerald-500/15
                      text-emerald-700 dark:text-emerald-400/80
                      bg-emerald-50 dark:bg-emerald-500/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        {/* Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-10"
        >
          <p className="text-xs font-mono font-semibold text-gray-400 dark:text-gray-500 tracking-widest uppercase mb-4">
            ◈ Featured Project
          </p>

          <motion.div
            whileHover={{ scale: 1.005 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative rounded-2xl overflow-hidden
              border border-emerald-100 dark:border-emerald-500/20
              bg-gradient-to-br from-white via-emerald-50/20 to-white
              dark:from-gray-900 dark:via-emerald-950/20 dark:to-gray-900
              hover:border-emerald-400/50 hover:shadow-lg hover:shadow-emerald-500/10
              transition-all duration-300 p-6 md:p-8"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-400/5 rounded-bl-full pointer-events-none" />

            {/* Header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Play size={15} className="text-emerald-400 fill-emerald-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg tracking-tight">TubeTalkie</h3>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 tracking-widest uppercase">
                    Live
                  </span>
                </div>
                <p className="text-xs font-mono text-gray-400 dark:text-gray-500 mt-0.5">RAG · LangChain · Groq · Chrome Extension</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-5 max-w-2xl">
              Chat with any YouTube video in real time. Paste a URL → fetches transcript →
              <span className="text-emerald-600 dark:text-emerald-400 font-medium"> LangChain RAG pipeline </span>
              answers questions about the video content using Groq's Llama 3.1.
            </p>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {["LangChain", "FastAPI", "FAISS", "Groq / Llama 3.1", "HuggingFace", "Docker", "Chrome Extension"].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] tracking-wider uppercase px-2.5 py-1
                    rounded border border-emerald-100 dark:border-emerald-500/15
                    text-emerald-700 dark:text-emerald-400/80
                    bg-emerald-50 dark:bg-emerald-500/5"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://tubetalkie-production.up.railway.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-xs tracking-wider uppercase
                  px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400
                  text-white font-semibold shadow-md shadow-emerald-500/25
                  transition-all duration-200"
              >
                <ExternalLink size={13} />
                Live Demo
              </a>
              <a
                href="https://github.com/AkashKumar2000/TubeTalkie"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-xs tracking-wider uppercase
                  px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700
                  text-gray-600 dark:text-gray-300
                  hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400
                  transition-all duration-200"
              >
                <Github size={13} />
                GitHub
              </a>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
