import { motion } from "framer-motion";

export default function SectionHeader({ num, title, color = "text-blue-500 dark:text-blue-400", lineColor = "from-blue-500/20" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="flex items-center gap-4 mb-14"
    >
      <span className="text-xs text-blue-500 dark:text-blue-400 tracking-widest">{num} —</span>
      <h2 className={`text-3xl md:text-4xl font-bold tracking-tight ${color}`}>{title}</h2>
      <div className={`flex-1 h-px bg-gradient-to-r ${lineColor} to-transparent`} />
    </motion.div>
  );
}
