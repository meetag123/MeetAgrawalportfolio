import Hero from "../components/Hero";
import Preloader from "../components/Preloader";
import ScrollManager from "../components/ScrollManager";
import About from "../components/About";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import ProjectsShowcase from "../components/ProjectsShowcase";
import Contact from "../components/Contact";

export default function Page() {
  return (
    <>
      <Preloader />
      <main className="min-h-screen">
        <ScrollManager />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <ProjectsShowcase />
        <Contact />
      </main>
    </>
  );
}
