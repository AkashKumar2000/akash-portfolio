import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./Pages/Home";
import Projects from "./Pages/Projects";
import ProjectDetail from "./Pages/ProjectDetail";
import Blog from "./Pages/Blog";
import BlogPost from "./Pages/BlogPost";
import Timeline from "./Pages/Timeline";
import Gallery from "./Pages/Gallery";

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen">
        {/* Fixed Navbar */}
        <Navbar />

        {/* 👇 THIS FIXES THE OVERLAP */}
        <main className="pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
