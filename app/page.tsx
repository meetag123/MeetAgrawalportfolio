import Hero from "../components/Hero";
import ProjectsShowcase from "../components/ProjectsShowcase";
import Skills from "../components/Skills";
import About from "../components/About";
import Experience from "../components/Experience";
import Contact from "../components/Contact";

export default function Page() {
  return (
    <main>
      <Hero />
      <ProjectsShowcase />
      <Skills />
      <About />
      <Experience />
      <Contact />
    </main>
  );
}
