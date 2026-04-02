import { motion } from "framer-motion";
import { BarChart2, Brain, Database, LineChart, ExternalLink, Github, Award, Code2, TrendingUp, Heart, Layers, Activity } from "lucide-react";
import SectionHeader from "./SectionHeader";

const stats = [
  { value: "~18%", label: "Sharpe Ratio Lift", sub: "LSTM Portfolio Optimizer" },
  { value: "91%", label: "F1 Score", sub: "Heart Sound Classification" },
  { value: "2", label: "Projects Shipped", sub: "Healthcare · FinTech" },
  { value: "50+", label: "SQL Problems Solved", sub: "StrataScratch · Med/Hard" },
];

const projects = [
  {
    icon: <TrendingUp size={15} className="text-blue-400" />,
    domain: "FinTech / Quantitative Finance",
    domainColor: "text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/5",
    title: "LSTM Portfolio Optimization",
    subtitle: "TensorFlow · PyPortfolioOpt · Pandas · NumPy",
    metric: { label: "~18% Sharpe Ratio improvement over baseline MPT" },
    description:
      "Combines LSTM neural networks with Modern Portfolio Theory to forecast asset volatility and build a forward-looking covariance matrix — replacing static historical data with dynamic predictions.",
    tags: ["LSTM", "TensorFlow", "PyPortfolioOpt", "Volatility Forecasting", "MPT", "NumPy"],
    github: "https://github.com/AkashKumar2000/LSTM-Portfolio-Optimization",
    live: null,
  },
  {
    icon: <Heart size={15} className="text-blue-400" />,
    domain: "Healthcare AI",
    domainColor: "text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/5",
    title: "Heart Sound Classification",
    subtitle: "Deep Learning · Audio Processing · CNN",
    metric: { label: "91% F1 · 3,000 PCG recordings · normal vs abnormal" },
    description:
      "Deep learning pipeline for classifying heart sounds from audio recordings. Extracts MFCC and mel-spectrogram features from PCG signals and trains a CNN classifier for automated cardiac screening.",
    tags: ["CNN", "Librosa", "MFCC", "Mel-Spectrogram", "TensorFlow", "Audio ML"],
    github: "https://github.com/AkashKumar2000/Heart-Sound-Classification",
    live: null,
  },
];

const certifications = [
  {
    title: "SQL (Basic)",
    issuer: "HackerRank",
    type: "Skills Certification Test",
    tags: ["SELECT", "Filtering", "Sorting", "Aggregations"],
    href: "https://www.hackerrank.com/certificates/",
  },
  {
    title: "SQL (Intermediate)",
    issuer: "HackerRank",
    type: "Skills Certification Test",
    tags: ["Joins", "Group By", "Nested Queries", "Set Operations"],
    href: "https://www.hackerrank.com/certificates/",
  },
  {
    title: "SQL (Advanced)",
    issuer: "HackerRank",
    type: "Skills Certification Test",
    tags: ["Subqueries", "Window Functions", "CTEs", "Query Optimization"],
    href: "https://www.hackerrank.com/certificates/",
  },
];

const capabilities = [
  {
    icon: <BarChart2 size={18} />,
    headline: "Turn raw data into actionable insights",
    description:
      "Explore messy datasets with Pandas and NumPy, uncover patterns through EDA, and communicate findings clearly with Matplotlib and Seaborn visualizations.",
    tags: ["EDA", "Pandas", "NumPy", "Seaborn", "Matplotlib"],
    proof: { label: "Analyzed: Stock + PCG audio datasets", href: "https://github.com/AkashKumar2000/Heart-Sound-Classification" },
  },
  {
    icon: <Brain size={18} />,
    headline: "Build and ship predictive ML models",
    description:
      "Train classification, regression, and clustering models with Scikit-learn and XGBoost. Tune hyperparameters, evaluate rigorously, and deploy beyond the notebook.",
    tags: ["Scikit-learn", "XGBoost", "Cross-Validation", "Feature Engineering"],
    proof: { label: "Built: LSTM Portfolio Optimizer", href: "https://github.com/AkashKumar2000/LSTM-Portfolio-Optimization" },
  },
  {
    icon: <Database size={18} />,
    headline: "Query and wrangle data at scale",
    description:
      "Write complex SQL queries, join multi-table schemas, and pull clean datasets from PostgreSQL or MongoDB — so the model always starts with the right data.",
    tags: ["SQL", "PostgreSQL", "MongoDB", "Data Wrangling"],
    proof: { label: "Certified: SQL Advanced · HackerRank", href: "https://www.hackerrank.com/certificates/" },
  },
  {
    icon: <LineChart size={18} />,
    headline: "Deep learning for real-world problems",
    description:
      "Design and train neural networks with TensorFlow and PyTorch for image, text, and tabular tasks — from architecture choices to training loops and evaluation.",
    tags: ["TensorFlow", "PyTorch", "Neural Networks", "Transfer Learning"],
    proof: { label: "Built: Heart Sound Classification (91% F1)", href: "https://github.com/AkashKumar2000/Heart-Sound-Classification" },
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.12 },
  }),
};

export default function DataScientistSection() {
  return (
    <section id="data-scientist" className="py-24 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          num="01"
          title="Data Scientist"
          color="text-blue-600 dark:text-blue-400"
          lineColor="from-blue-500/20"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-10 max-w-2xl"
        >
          I don't just run notebooks — I build end-to-end data pipelines that go from raw
          data to deployed models. Here's what I can actually deliver.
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
              className="relative rounded-xl border border-blue-100 dark:border-blue-500/15
                bg-white dark:bg-white/[0.02] p-4 overflow-hidden
                hover:border-blue-300 dark:hover:border-blue-500/30
                hover:shadow-md hover:shadow-blue-500/5 transition-all duration-300"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
              <p className="text-2xl font-bold text-blue-500 dark:text-blue-400 leading-none mb-1">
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

        {/* Capabilities Grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.headline}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="group relative rounded-xl border border-blue-100 dark:border-blue-500/15
                bg-white dark:bg-white/[0.02]
                hover:border-blue-400/50 dark:hover:border-blue-500/40
                hover:shadow-lg hover:shadow-blue-500/5
                transition-all duration-300 p-6 overflow-hidden"
            >
              {/* Top glow on hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon */}
              <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 dark:text-blue-400 mb-4">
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
                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-blue-500 dark:text-blue-400
                  hover:text-blue-600 dark:hover:text-blue-300 transition-colors mb-4"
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
                      rounded border border-blue-100 dark:border-blue-500/15
                      text-blue-700 dark:text-blue-400/80
                      bg-blue-50 dark:bg-blue-500/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Projects */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-10"
        >
          <p className="text-xs font-mono font-semibold text-gray-400 dark:text-gray-500 tracking-widest uppercase mb-4">
            ◈ Projects
          </p>

          <div className="flex flex-col gap-5">
            {projects.map((proj, i) => (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.005 }}
                transition={{ duration: 0.45, delay: i * 0.1, type: "spring", stiffness: 300, damping: 25 }}
                viewport={{ once: true }}
                className="relative rounded-2xl overflow-hidden
                  border border-blue-100 dark:border-blue-500/20
                  bg-gradient-to-br from-white via-blue-50/20 to-white
                  dark:from-gray-900 dark:via-blue-950/20 dark:to-gray-900
                  hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/10
                  transition-all duration-300 p-6 md:p-8"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/5 rounded-bl-full pointer-events-none" />

                {/* Domain badge */}
                <div className="mb-3">
                  <span className={`font-mono text-[10px] tracking-wider uppercase px-2 py-1 rounded border ${proj.domainColor}`}>
                    {proj.domain}
                  </span>
                </div>

                {/* Header */}
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    {proj.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-base tracking-tight">
                      {proj.title}
                    </h3>
                    <p className="text-xs font-mono text-gray-400 dark:text-gray-500 mt-0.5">
                      {proj.subtitle}
                    </p>
                  </div>
                </div>

                {/* Metric pill */}
                <div className="mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold
                    text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10
                    border border-blue-200 dark:border-blue-500/20 rounded-full px-3 py-1">
                    <Layers size={11} />
                    {proj.metric.label}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4 max-w-2xl">
                  {proj.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] tracking-wider uppercase px-2 py-1
                        rounded border border-blue-100 dark:border-blue-500/15
                        text-blue-700 dark:text-blue-400/80
                        bg-blue-50 dark:bg-blue-500/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3">
                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 font-mono text-xs tracking-wider uppercase
                        px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-400
                        text-white font-semibold shadow-md shadow-blue-500/25
                        transition-all duration-200"
                    >
                      <ExternalLink size={13} />
                      Live Demo
                    </a>
                  )}
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-mono text-xs tracking-wider uppercase
                      px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700
                      text-gray-600 dark:text-gray-300
                      hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400
                      transition-all duration-200"
                  >
                    <Github size={13} />
                    GitHub
                  </a>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-10"
        >
          <p className="text-xs font-mono font-semibold text-gray-400 dark:text-gray-500 tracking-widest uppercase mb-4">
            ◈ Certifications
          </p>

          <div className="flex flex-col gap-4">
            {certifications.map((cert, i) => (
              <motion.a
                key={cert.title}
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative flex items-start gap-4 rounded-xl
                  border border-blue-100 dark:border-blue-500/15
                  bg-white dark:bg-white/[0.02]
                  hover:border-blue-400/50 dark:hover:border-blue-500/40
                  hover:shadow-lg hover:shadow-blue-500/5
                  transition-all duration-300 p-5 overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon */}
                <div className="w-9 h-9 shrink-0 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 dark:text-blue-400 mt-0.5">
                  <Award size={18} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <span className="font-semibold text-gray-900 dark:text-white text-sm">
                      {cert.title}
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-blue-500/30 text-blue-600 dark:text-blue-400 bg-blue-500/5 tracking-widest uppercase">
                      {cert.type}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">
                    Issued by {cert.issuer}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] tracking-wider uppercase px-2 py-1
                          rounded border border-blue-100 dark:border-blue-500/15
                          text-blue-700 dark:text-blue-400/80
                          bg-blue-50 dark:bg-blue-500/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Arrow */}
                <ExternalLink size={14} className="shrink-0 text-gray-300 dark:text-gray-600 group-hover:text-blue-400 transition-colors duration-200 mt-1" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* StrataScratch Profile */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-10"
        >
          <p className="text-xs font-mono font-semibold text-gray-400 dark:text-gray-500 tracking-widest uppercase mb-4">
            ◈ Practice Profiles
          </p>

          <motion.div
            whileHover={{ scale: 1.005 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative rounded-2xl overflow-hidden
              border border-blue-100 dark:border-blue-500/20
              bg-gradient-to-br from-white via-blue-50/20 to-white
              dark:from-gray-900 dark:via-blue-950/20 dark:to-gray-900
              hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/10
              transition-all duration-300 p-6 md:p-8"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-400/5 rounded-bl-full pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 dark:text-blue-400">
                  <Code2 size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg tracking-tight">StrataScratch</h3>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-blue-500/30 text-blue-600 dark:text-blue-400 bg-blue-500/5 tracking-widest uppercase">
                      Data Science Practice
                    </span>
                  </div>
                  <p className="text-xs font-mono text-gray-400 dark:text-gray-500 mt-0.5">@akashkum71</p>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex gap-6 mb-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-500 dark:text-blue-400 leading-none">50+</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Questions Solved</p>
              </div>
              <div className="w-px bg-blue-100 dark:bg-blue-500/15" />
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-500 dark:text-blue-400 leading-none">60%</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Medium / Hard</p>
              </div>
            </div>

            {/* Language tags */}
            <div className="flex flex-wrap gap-2 mb-5">
              {[
                { label: "SQL", primary: true },
                { label: "+ Python", primary: false },
              ].map(({ label, primary }) => (
                <span
                  key={label}
                  className={`font-mono text-xs font-semibold px-3 py-1 rounded-full border transition-colors
                    ${primary
                      ? "bg-blue-500 border-blue-500 text-white shadow-sm shadow-blue-500/30"
                      : "border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/5"
                    }`}
                >
                  {label}
                </span>
              ))}
            </div>

            {/* Topic tags */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {["Netflix questions", "Airbnb questions", "Google questions", "Window Functions", "Pandas"].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] tracking-wider uppercase px-2 py-1
                    rounded border border-blue-100 dark:border-blue-500/15
                    text-blue-700 dark:text-blue-400/80
                    bg-blue-50 dark:bg-blue-500/5"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* View Profile Button */}
            <a
              href="https://platform.stratascratch.com/user/akashkum71"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-wider uppercase
                px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-400
                text-white font-semibold shadow-md shadow-blue-500/25
                transition-all duration-200"
            >
              <ExternalLink size={13} />
              View Profile
            </a>

            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
