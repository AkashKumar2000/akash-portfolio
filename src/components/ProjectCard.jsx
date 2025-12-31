import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <div className="border dark:border-gray-700 rounded p-5">
      <h3 className="font-semibold text-xl">{project.title}</h3>
      <p className="text-sm mt-2">{project.description}</p>

      <div className="flex gap-3 mt-3">
        <a href={project.github} target="_blank">
          GitHub
        </a>
        <a href={project.demo} target="_blank">
          Live Demo
        </a>
        <Link to={`/projects/${project.slug}`} className="font-semibold">
          Case Study →
        </Link>
      </div>
    </div>
  );
}
