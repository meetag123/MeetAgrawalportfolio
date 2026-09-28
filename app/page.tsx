import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Preloader from "../components/Preloader";
import CustomCursor from "../components/CustomCursor";
import ScrollManager from "../components/ScrollManager";
import About from "../components/About";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import ProjectsShowcase from "../components/ProjectsShowcase";
import Contact from "../components/Contact";
// SmoothScroll removed; using ScrollManager

export default function Page() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <Navbar />
      <main className="min-h-screen">
        <ScrollManager />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <ProjectsShowcase />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
