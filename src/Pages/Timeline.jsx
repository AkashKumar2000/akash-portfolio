import { motion } from "framer-motion";

const timeline = [
  {
    year: "2019",
    title: "Completed Schooling",
    desc: "Built a strong academic foundation with emphasis on analytical thinking and problem-solving.",
  },
  {
    year: "2019 – 2023",
    title: "Bachelor of Technology (B.Tech)",
    desc: "Strengthened core computer science fundamentals including data structures, algorithms, operating systems, databases, and computer networks through coursework and practical labs.",
  },
  {
    year: "2023 – 2025",
    title: "GATE Preparation & Deep CS Foundations",
    desc: "Undertook intensive preparation for the GATE examination, developing strong depth in core computer science subjects such as Operating Systems, DBMS, Computer Networks, Algorithms, and Discrete Mathematics.",
  },
  {
    year: "2025 – Present",
    title: "M.E. in Artificial Intelligence",
    desc: "Strengthening core AI expertise through advanced coursework and hands-on work in ML, DL, and data-intensive systems. Emphasis on problem formulation, model performance, and system-level thinking.",
  },
];

export default function Timeline() {
  return (
    <section className="relative py-24 px-6 max-w-5xl mx-auto">
      <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-16">
        My <span className="text-blue-500 dark:text-blue-400">Journey</span>
      </h2>

      {/* Vertical Line */}
      <div className="absolute left-6 top-32 h-[75%] w-[2px] bg-gradient-to-b from-blue-500/40 via-purple-500/40 to-transparent" />

      <div className="space-y-16">
        {timeline.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="relative pl-16"
          >
            {/* Dot */}
            <div className="absolute left-[18px] top-2 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_15px_#3b82f6]" />

            {/* Card */}
            <div className="bg-gray-50 dark:bg-white/5 backdrop-blur-md border border-gray-200 dark:border-white/10 rounded-xl p-6 hover:border-blue-500/50 transition-colors duration-300">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                {item.year}
              </h3>
              <p className="mt-1 text-blue-600 dark:text-blue-300 font-medium">
                {item.title}
              </p>
              <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
