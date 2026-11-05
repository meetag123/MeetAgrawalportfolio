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
import Galaxy from "../components/Galaxy";
import OrbitalBalls from "../components/OrbitalBalls";

export default function Page() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <Navbar />
      <main className="min-h-screen">
        <ScrollManager />
        <div className="relative">
          <div
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(ellipse at 78% 12%, rgba(81, 105, 164, 0.14), transparent 30%), linear-gradient(180deg, #11110e 0%, #090909 16%, #050505 100%)",
            }}
          />
          <div className="pointer-events-none absolute inset-0 z-0">
            <Galaxy
              mouseRepulsion
              mouseInteraction
              density={1.1}
              glowIntensity={0.8}
              saturation={24}
              hueShift={48}
              twinkleIntensity={0.3}
              rotationSpeed={0.08}
              repulsionStrength={2.2}
              starSpeed={14}
              speed={1}
            />
          </div>
          <OrbitalBalls />
          <Hero />
          <About />
          <Experience />
          <Skills />
          <ProjectsShowcase />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
