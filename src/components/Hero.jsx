import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Github, FileText } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{ backgroundImage: "url('/bg.jpg')" }}
      />

      {/* Dark Overlay (IMPORTANT) */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-black/60 to-purple-900/40" />

      {/* Glow */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/20 blur-3xl rounded-full" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-4xl text-center px-6"
      >
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Akash Kumar
          </span>
        </h1>

        {/* Animated Role */}
        <div className="mt-4 text-xl md:text-2xl font-medium text-gray-200">
          <TypeAnimation
            sequence={[
              "AI / ML Engineer",
              1500,
              "GenAI Developer",
              1500,
              "Data Engineer",
              1500,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </div>

        {/* Description */}
        <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
          I build AI systems, GenAI applications, and scalable data pipelines.
          Passionate about solving real-world problems using machine learning
          and modern engineering.
        </p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <Link
            to="/projects"
            className="px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition shadow-lg"
          >
            View Projects
          </Link>

          <a
            href="/Akash_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg border border-white/30 text-white hover:bg-white/10 transition"
          >
            <FileText className="inline mr-2" size={18} />
            Resume
          </a>

          <a
            href="https://github.com/AkashKumar2000"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg border border-white/30 text-white hover:bg-white/10 transition"
          >
            <Github className="inline mr-2" size={18} />
            GitHub
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
