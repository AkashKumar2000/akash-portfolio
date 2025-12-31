import { useParams } from "react-router-dom";
import matter from "gray-matter";
import { useEffect, useState } from "react";

export default function ProjectDetail() {
  const { slug } = useParams();
  const [content, setContent] = useState("");

  useEffect(() => {
    fetch(`/src/content/projects/${slug}.md`)
      .then((res) => res.text())
      .then((text) => {
        const { content } = matter(text);
        setContent(content);
      });
  }, [slug]);

  return (
    <article className="prose dark:prose-invert p-10 max-w-3xl mx-auto">
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </article>
  );
}
