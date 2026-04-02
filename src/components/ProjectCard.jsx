import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Github, ExternalLink, BookOpen } from "lucide-react";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group border dark:border-gray-700 rounded-xl p-6 bg-white dark:bg-gray-800/50
                 hover:border-blue-500/60 dark:hover:border-blue-500/60
                 hover:shadow-xl hover:shadow-blue-500/10
                 transition-colors duration-300"
    >
      <h3 className="font-semibold text-xl group-hover:text-blue-500 transition-colors">
        {project.title}
      </h3>
      <p className="text-sm mt-2 text-gray-600 dark:text-gray-400">
        {project.description}
      </p>

      <div className="flex gap-4 mt-5">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400
                       hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
          >
            <Github size={15} />
            GitHub
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400
                       hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
          >
            <ExternalLink size={15} />
            Live Demo
          </a>
        )}
        <Link
          to={`/projects/${project.slug}`}
          className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400
                     hover:text-blue-700 dark:hover:text-blue-300 transition-colors ml-auto"
        >
          <BookOpen size={15} />
          Case Study →
        </Link>
      </div>
    </motion.div>
  );
}
