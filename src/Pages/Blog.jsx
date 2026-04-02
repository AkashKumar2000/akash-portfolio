import { Link } from "react-router-dom";
import fm from "front-matter";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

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
        const parsed = fm(content);
        const slug = path.split("/").pop().replace(".md", "");
        return { ...parsed.attributes, slug };
      });
      setPosts(allPosts);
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
        {posts.map((post, i) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
          >
            <Link to={`/blog/${post.slug}`} className="group block">
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full aspect-[16/9] object-contain bg-gray-100 dark:bg-gray-800 p-4 rounded-lg
                             transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="text-sm text-gray-500 mb-2">
                {post.date} · {post.category}
              </div>

              <h2 className="text-xl font-semibold mb-2 group-hover:text-blue-500 transition-colors duration-200">
                {post.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {post.summary}
              </p>

              <span className="inline-block mt-3 text-sm text-blue-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                Read more →
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
