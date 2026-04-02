import { motion } from "framer-motion";
import { Github, ChevronDown, Brain, Sparkles, BarChart3, ArrowRight, Linkedin } from "lucide-react";

const badges = [
  { label: "Data Scientist",  color: "border-blue-400/60 text-blue-300 bg-blue-500/10" },
  { label: "AI Engineer",     color: "border-purple-400/60 text-purple-300 bg-purple-500/10" },
  { label: "GenAI Developer", color: "border-emerald-400/60 text-emerald-300 bg-emerald-500/10" },
];

const specialtyCards = [
  {
    id: "data-scientist",
    icon: BarChart3,
    title: "Data Scientist",
    tagline: "Turning raw data into decisions",
    iconBg: "from-blue-500 to-cyan-500",
    border: "hover:border-blue-500/50",
    glow: "hover:shadow-blue-500/20",
    arrow: "text-blue-400 group-hover:text-blue-300",
  },
  {
    id: "ai-engineer",
    icon: Brain,
    title: "AI Engineer",
    tagline: "Research to production-ready models",
    iconBg: "from-purple-500 to-violet-500",
    border: "hover:border-purple-500/50",
    glow: "hover:shadow-purple-500/20",
    arrow: "text-purple-400 group-hover:text-purple-300",
  },
  {
    id: "genai",
    icon: Sparkles,
    title: "GenAI Developer",
    tagline: "Building next-gen AI applications",
    iconBg: "from-emerald-500 to-teal-500",
    border: "hover:border-emerald-500/50",
    glow: "hover:shadow-emerald-500/20",
    arrow: "text-emerald-400 group-hover:text-emerald-300",
  },
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-cover bg-center scale-110" style={{ backgroundImage: "url('/bg.jpg')" }} />
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-black/60 to-purple-900/30" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,179,237,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(99,179,237,0.05) 1px,transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Orb glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.06)_0%,transparent_65%)] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl px-6 flex flex-col items-start gap-14 py-24">

        {/* Bio block */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-px bg-blue-400" />
            <span className="text-xs text-blue-400 tracking-widest uppercase">
              Available for opportunities
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-none tracking-tight mb-6">
            <span className="block text-white">Hi, I'm</span>
            <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Akash Kumar
            </span>
          </h1>

          {/* Role badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            {badges.map((b) => (
              <span key={b.label} className={`text-xs px-3 py-1.5 rounded-full border ${b.color}`}>
                {b.label}
              </span>
            ))}
          </div>

          <p className="text-gray-300 text-base leading-relaxed max-w-xl mb-8">
            I build AI systems, GenAI applications, and scalable data pipelines.
            Passionate about solving real-world problems at the intersection of
            machine learning, data engineering, and modern software.
          </p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => scrollTo("projects")}
              className="px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition shadow-lg"
            >
              View Projects
            </button>
            <a
              href="https://github.com/AkashKumar2000"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg border border-white/30 text-white hover:bg-white/10 transition flex items-center gap-2"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/akash-bargoti/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg border border-white/30 text-white hover:bg-white/10 transition flex items-center gap-2"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
          </motion.div>
        </motion.div>

        {/* Specialty cards — click scrolls to deep section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
          {specialtyCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                onClick={() => scrollTo(card.id)}
                className={`group text-left p-5 rounded-xl
                  bg-white/5 backdrop-blur-sm border border-white/10
                  ${card.border} ${card.glow}
                  hover:shadow-xl transition-all duration-300`}
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${card.iconBg} flex items-center justify-center mb-3 shadow-lg`}>
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="font-semibold text-white text-sm mb-1">{card.title}</h3>
                <p className="text-gray-400 text-xs mb-4 leading-relaxed">{card.tagline}</p>
                <div className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${card.arrow}`}>
                  Explore
                  <motion.span
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                  >
                    <ArrowRight size={12} />
                  </motion.span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/40 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
