"use client";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectsShowcase() {
  return (
    <section id="projects" className="relative z-10 py-24">
      <div className="container mx-auto px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-yellow">
            Portfolio
          </p>
          <h3 className="mt-4 text-4xl font-bold md:text-5xl">
            Selected Projects
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
