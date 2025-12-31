import { Link } from "react-router-dom";
import fm from "front-matter";
import { useEffect, useState } from "react";

/* Load all markdown files */
const blogFiles = import.meta.glob("/src/content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export default function Blog() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    try {
      const allPosts = Object.entries(blogFiles).map(([path, content]) => {
        const parsed = fm(content); // parse frontmatter
        const slug = path.split("/").pop().replace(".md", "");

        return {
          ...parsed.attributes, // frontmatter values
          slug,
        };
      });

      setPosts(allPosts);
      console.log("Loaded Blogs:", allPosts);
    } catch (err) {
      console.error("BLOG LOAD ERROR:", err);
    }
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold mb-4">Blogs</h1>
        <p className="max-w-2xl mx-auto text-gray-500">
          Longform articles on technology, computer science, AI, and systems.
        </p>
      </div>

      {posts.length === 0 && (
        <p className="text-center text-gray-500">No blogs found.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {posts.map((post) => (
          <Link key={post.slug} to={`/blog/${post.slug}`} className="group">
            <div className="overflow-hidden rounded-lg mb-4">
              <img
                src={post.image}
                alt={post.title}
                className="w-full aspect-[16/9] object-contain bg-gray-100 dark:bg-gray-800 p-4 rounded-lg"
              />
            </div>

            <div className="text-sm text-gray-500 mb-2">
              {post.date} · {post.category}
            </div>

            <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
            <p className="text-gray-600 text-sm">{post.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
