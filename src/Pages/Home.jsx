import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import DataScientistSection from "../components/DataScientistSection";
import AIEngineerSection from "../components/AIEngineerSection";
import GenAISection from "../components/GenAISection";
import Projects from "./Projects";
import Contact from "../components/Contact";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    const target = location.state?.scrollTo;
    if (target) {
      const el = document.getElementById(target);
      setTimeout(() => el?.scrollIntoView({ behavior: "smooth" }), 300);
    }
  }, [location.state]);

  return (
    <>
      <div id="home">
        <Hero />
      </div>
      <DataScientistSection />
      <AIEngineerSection />
      <GenAISection />
      <div id="projects">
        <Projects />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </>
  );
}
