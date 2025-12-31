import ProjectCard from "../components/ProjectCard";

const projects = [
  {
    title: "AI Document Summarizer",
    description: "Transformer-based long document summarization",
    github: "https://github.com/yourname",
    demo: "https://demo.link",
    slug: "ai-document-summarizer",
  },
];

export default function Projects() {
  return (
    <section className="p-10 grid md:grid-cols-2 gap-6">
      {projects.map((p) => (
        <ProjectCard key={p.slug} project={p} />
      ))}
    </section>
  );
}
