import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const pipeline = [
  { label: "Input",    name: "Data / Docs" },
  { label: "Process",  name: "Embeddings" },
  { label: "Retrieve", name: "Vector DB" },
  { label: "Generate", name: "LLM / GPT" },
  { label: "Output",   name: "API / App" },
];

const specialties = [
  { num: "01", title: "RAG Systems",      desc: "Retrieval-augmented generation pipelines for Q&A over large document collections.", tech: ["LangChain", "Pinecone", "OpenAI"] },
  { num: "02", title: "AI Agents",        desc: "Multi-agent workflows with tool use, memory, and autonomous task execution.",       tech: ["LangGraph", "AutoGen", "Claude API"] },
  { num: "03", title: "LLM Fine-tuning",  desc: "Fine-tuning open-source LLMs on domain-specific data with LoRA/QLoRA adapters.",   tech: ["HuggingFace", "LoRA", "PEFT"] },
  { num: "04", title: "Model Deployment", desc: "Containerizing and serving ML models with FastAPI and cloud infrastructure.",       tech: ["FastAPI", "Docker", "AWS"] },
  { num: "05", title: "Vector Databases", desc: "Semantic search and similarity retrieval using modern vector stores.",              tech: ["Pinecone", "Chroma", "FAISS"] },
  { num: "06", title: "MLOps & Tracking", desc: "Experiment tracking, model versioning, and production monitoring pipelines.",      tech: ["MLflow", "Airflow", "W&B"] },
];

export default function AIEngineerSection() {
  return (
    <section id="ai-engineer" className="py-24 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          num="02"
          title="AI Engineer"
          color="text-purple-600 dark:text-purple-400"
          lineColor="from-purple-500/20"
        />

        {/* Pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center overflow-x-auto mb-14 pb-2 gap-0"
        >
          {pipeline.map((step, i) => (
            <div key={i} className="flex items-center shrink-0">
              <div className="flex flex-col items-center text-center min-w-[110px] px-3 py-4
                bg-gray-50 dark:bg-white/5
                border border-purple-200 dark:border-purple-500/20
                hover:border-purple-400 hover:-translate-y-1
                transition-all duration-300 cursor-default"
              >
                <span className="text-[10px] text-gray-400 dark:text-gray-500 tracking-widest uppercase mb-1">
                  {step.label}
                </span>
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                  {step.name}
                </span>
              </div>
              {i < pipeline.length - 1 && (
                <span className="text-purple-400/60 text-lg px-2 shrink-0">→</span>
              )}
            </div>
          ))}
        </motion.div>

        {/* Specialty cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {specialties.map((spec, i) => (
            <motion.div
              key={spec.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              viewport={{ once: true }}
              className="relative bg-gray-50 dark:bg-white/[0.03]
                border border-purple-100 dark:border-purple-500/15
                hover:border-purple-400/50 hover:-translate-y-1
                transition-all duration-300 p-5 rounded-xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 to-purple-400/20" />
              <p className="text-[10px] text-gray-400 dark:text-gray-500 tracking-widest uppercase mb-2">
                Specialty // {spec.num}
              </p>
              <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-2">{spec.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-3">{spec.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {spec.tech.map((t) => (
                  <span key={t}
                    className="text-xs px-2 py-0.5
                      bg-purple-50 dark:bg-purple-500/10
                      border border-purple-200 dark:border-purple-500/25
                      text-purple-600 dark:text-purple-400 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
