import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import fm from "front-matter";
import ReactMarkdown from "react-markdown";

/* Load blog files */
const blogFiles = import.meta.glob("/src/content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    try {
      const matchedPath = Object.keys(blogFiles).find(
        (path) => path.includes(`${slug}.md`) // more reliable matching
      );

      if (!matchedPath) {
        setPost({ notFound: true });
        return;
      }

      const rawContent = blogFiles[matchedPath];
      const parsed = fm(rawContent);

      setPost({
        ...parsed.attributes,
        content: parsed.body,
      });

      console.log("Loaded Post:", parsed.attributes);
    } catch (err) {
      console.error("BLOG POST ERROR:", err);
    }
  }, [slug]);

  if (post?.notFound)
    return (
      <div className="text-center py-20 text-gray-500">Blog not found.</div>
    );

  if (!post)
    return (
      <div className="text-center py-20 text-gray-500">Loading blog...</div>
    );

  return (
    <article className="max-w-3xl mx-auto px-6 py-16">
      {/* Title */}
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

      {/* Meta */}
      <div className="text-sm text-gray-500 mb-8">
        {post.date} · {post.category}
      </div>

      {/* Markdown Content */}
      <div
        className="
    prose
    prose-lg
    max-w-none

    /* Light mode */
    prose-p:text-gray-800
    prose-li:text-gray-800
    prose-headings:text-Black-700
    prose-strong:text-gray-900
    prose-a:text-blue-700
    prose-blockquote:text-gray-700

    /* Dark mode */
    dark:prose-p:text-gray-300
    dark:prose-li:text-gray-300
    dark:prose-headings:text-blue-400
    dark:prose-strong:text-white
    dark:prose-a:text-blue-400
    dark:prose-blockquote:text-gray-400
  "
      >
        <ReactMarkdown
          components={{
            img: ({ node, ...props }) => (
              <img
                {...props}
                className="w-full max-w-3xl mx-auto my-8 rounded-lg shadow-md"
                loading="lazy"
              />
            ),
          }}
        >
          {post.content}
        </ReactMarkdown>
      </div>
    </article>
  );
}
